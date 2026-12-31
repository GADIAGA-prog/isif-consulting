import http from 'node:http'
import {randomBytes,timingSafeEqual} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import app from './app.mjs'
const {SUPABASE_URL,SUPABASE_KEY,ISIF_DB_TOKEN,ISIF_ADMIN_PASSWORD,RENDER_EXTERNAL_URL}=process.env
if(!SUPABASE_URL||!SUPABASE_KEY||!ISIF_DB_TOKEN||!ISIF_ADMIN_PASSWORD||ISIF_ADMIN_PASSWORD.length<16)throw Error('Configuration incomplète')
const base=new URL(RENDER_EXTERNAL_URL).origin
globalThis.files=Object.create(null)
for(const [name,mime] of Object.entries({'style.css':'text/css','site.js':'application/javascript','hero.png':'image/png','logo.png':'image/png'})){
files['/'+name]=[mime,readFileSync(existsSync(name)?name:'site/'+name).toString('base64')]}
const columns=['id','kind','title','subtitle','body','image','link','visible','stamp']
const row=v=>Object.fromEntries(columns.map((k,i)=>[k,v[i]]))
async function rest(query='',method='GET',data,prefer){
let r=await fetch(SUPABASE_URL+'/rest/v1/isif_posts'+query,{method,headers:{apikey:SUPABASE_KEY,'x-isif-access':ISIF_DB_TOKEN,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(12000)})
if(!r.ok)throw Error('Database HTTP '+r.status)
return method==='GET'?r.json():null
}
async function inbox(data,offset=0){
const endpoint=SUPABASE_URL+'/rest/v1/isif_contact'+(data?'':'?order=created_at.desc&limit=26&offset='+offset)
const result=await fetch(endpoint,{method:data?'POST':'GET',headers:{apikey:SUPABASE_KEY,'x-isif-access':ISIF_DB_TOKEN,'Content-Type':'application/json',Prefer:'return=minimal'},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(10000)})
if(!result.ok)throw Error('Contact indisponible')
if(!data)return result.json()
}
const DB={inbox,
async batch(statements){await rest('?on_conflict=id','POST',statements.slice(1).map(q=>row(q.values)),'resolution=ignore-duplicates,return=minimal')},
prepare(sql){return {values:[],bind(...v){this.values=v;return this},
async all(){let filter=sql.includes('visible=1')?'&visible=eq.1&select=id,title,subtitle,image,kind,stamp,link':'';let results=[]
for(let offset=0;;offset+=300){let page=await rest('?order=stamp.desc,id.asc&limit=300&offset='+offset+filter);results.push(...page);if(page.length<300)break}
return {results}},
async first(){const id=this.values[0];if(!/^(isif-\d+|[a-f0-9-]{36})$/.test(id))return null
return (await rest('?id=eq.'+id+(sql.includes('visible=1')?'&visible=eq.1':'')))[0]||null},
async run(){if(sql.startsWith('UPDATE')){if(!/^(isif-\d+|[a-f0-9-]{36})$/.test(this.values[0]))throw Error('Identifiant incorrect')
return rest('?id=eq.'+this.values[0],'PATCH',{visible:0})}
if(sql.startsWith('INSERT OR REPLACE'))return rest('?on_conflict=id','POST',row(this.values),'resolution=merge-duplicates,return=minimal')
throw Error('Opération indisponible')}}}}
const pool=new Map(),limited=new Map()
const cookie=(v,seconds)=>'__Host-isif='+v+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+seconds
setInterval(()=>{for(let m of [pool,limited])for(let [k,v] of m)if(v.until<Date.now())m.delete(k)},60000).unref()
export async function handle(req,res){
try{
let url=new URL(req.url,base)
if(url.origin!==base){res.writeHead(400);return res.end()}
if(url.pathname==='/healthz'){res.writeHead(200);return res.end('OK')}
if(!['GET','POST','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
let body='';req.setEncoding('utf8')
for await(let chunk of req){body+=chunk;if(body.length>110000){res.writeHead(413);return res.end()}}
let sid=req.headers.cookie?.split(/; */).find(x=>x.startsWith('__Host-isif='))?.split('=')[1]
let admin=!!sid&&pool.get(sid)?.until>Date.now()
res.setHeader('Cache-Control','no-store');res.setHeader('X-Frame-Options','DENY')
if(req.method==='POST'&&url.pathname==='/contact'){
if(![base,'https://isifconsulting.com','https://www.isifconsulting.com'].includes(req.headers.origin)||!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')){res.writeHead(403);return res.end('Requête refusée.')}
const key='contact:'+(req.headers['x-forwarded-for']?.split(',').at(-1)?.trim()||req.socket.remoteAddress)
let bucket=limited.get(key)
if(!bucket||bucket.until<Date.now()){bucket={n:0,until:Date.now()+300000};limited.set(key,bucket)}
if(++bucket.n>6){res.writeHead(429,{'Content-Type':'text/plain;charset=utf-8'});return res.end('Trop de demandes. Réessayez dans cinq minutes.')}
}else if(req.method==='POST'&&req.headers.origin!==base){res.writeHead(403);return res.end()}
if(url.pathname==='/logout'){pool.delete(sid);res.writeHead(303,{Location:'/','Set-Cookie':cookie('',0)});return res.end()}
if(url.pathname==='/admin'&&!admin){
if(req.method==='POST'){
let ip=req.headers['x-forwarded-for']?.split(',').at(-1)?.trim()||req.socket.remoteAddress
let record=limited.get(ip)||{n:0,until:Date.now()+60000};limited.set(ip,record)
if(++record.n>8){res.writeHead(429);return res.end('Patientez une minute avant de réessayer.')}
let submitted=Buffer.from(new URLSearchParams(body).get('password')||''),secret=Buffer.from(ISIF_ADMIN_PASSWORD)
if(submitted.length===secret.length&&timingSafeEqual(submitted,secret)){
let token=randomBytes(32).toString('hex');pool.set(token,{until:Date.now()+14400000});limited.delete(ip)
res.writeHead(303,{Location:'/admin','Set-Cookie':cookie(token,14400)});return res.end()}
}
res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Content-Security-Policy':"default-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",'X-Robots-Tag':'noindex'})
return res.end('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Administration | ISIF Consulting</title><link rel="stylesheet" href="/style.css"><section class="wrap story"><a href="/" class="logo"><img src="/logo.png" alt="ISIF Consulting"></a><h2>Espace administrateur</h2><form method="post" action="/admin"><label>Mot de passe<input name="password" type="password" autocomplete="current-password" required></label><button class="btn">Se connecter</button> '+(req.method==='POST'?'Accès refusé.':'')+'</form><a href="/">Retour au site</a></section></html>')}
let request=new Request(url,{method:req.method==='HEAD'?'GET':req.method,headers:{origin:req.headers.origin||'','content-type':req.headers['content-type']||''},body:req.method==='POST'?body:undefined})
let result=await app.fetch(request,{LOCAL:true,ADMIN:admin,DB})
res.writeHead(result.status,Object.fromEntries(result.headers));res.end(req.method==='HEAD'?undefined:Buffer.from(await result.arrayBuffer()))
}catch(e){console.error(e.message.slice(0,80));res.writeHead(503,{'content-type':'text/plain; charset=utf-8'});res.end('Service momentanément indisponible. Veuillez réessayer.')}}
if(process.env.NODE_ENV!=='test')http.createServer(handle).listen(Number(process.env.PORT||10000),'0.0.0.0')

