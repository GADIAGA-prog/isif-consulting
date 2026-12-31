const $=s=>document.querySelector(s), mailDraft=(subject,body)=>'mailto:contact@isifconsulting.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const c=$('canvas')
if(c){
const g=c.getContext('2d'),TAU=2*Math.PI,pts=[],edges=[]
for(let i=0;i<49;i++){
let a=(i/48-.5)*Math.PI,r=Math.cos(a),n=Math.round(100*r)
for(let j=0;j<n;j++)pts.push([r*Math.cos(j*TAU/n),Math.sin(a),r*Math.sin(j*TAU/n)])}
const P=(t,a,r=1)=>[Math.cos(t)*Math.cos(a)*r,Math.sin(a)*r,Math.sin(t)*Math.cos(a)*r]
for(let i=0;i<7;i++){
let line=[]
for(let j=0;j<=72;j++){let f=j/72;line.push(P(1.45+(i%2?-1:1)*f*(.65+i*.25),.12+f*Math.cos(i*2.5)*1.19,1+.42*Math.sin(f*Math.PI)))}
edges.push(line)}
let yaw=0,drag=null,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,visible=true,last=0
function draw(){
let w=Math.min(1250,Math.floor(c.clientWidth*devicePixelRatio));if(c.width!==w)c.width=c.height=w
g.setTransform(w/600,0,0,w/600,w/2,w/2);g.clearRect(-300,-300,600,600)
const ca=Math.cos(yaw),sa=Math.sin(yaw),proj=([x,y,z])=>{let X=x*ca-z*sa,Z=z*ca+x*sa,Y=y*.96-Z*.28;Z=Z*.96+y*.28;let k=206/(1-Z*.19);return [k*(X*.94-Y*.34),k*(Y*.94+X*.34),Z]}
let fill=g.createRadialGradient(-80,-110,5,0,0,210);fill.addColorStop(0,'#1e8168');fill.addColorStop(1,'#032d29');g.fillStyle=fill;g.beginPath();g.arc(0,0,210,0,TAU);g.fill()
g.strokeStyle='#9ce6ba44';g.lineWidth=1
for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,239+i*20,216+i*8,-.55,0,TAU);g.stroke()}
for(let p of pts){let [x,y,z]=proj(p);if(z<.18)continue;g.fillStyle=z>.65?'#9ae6b9':'#55a891';g.beginPath();g.arc(x,y,1+z*1.55,0,TAU);g.fill()}
for(let line of edges){g.beginPath();let on=false;for(let p of line){let [x,y,z]=proj(p);if(z<.16&&x*x+y*y<44100){on=false;continue}if(on)g.lineTo(x,y);else g.moveTo(x,y);on=true}g.strokeStyle='#ffb36e';g.lineWidth=1.6;g.stroke()
for(let p of [line[0],line.at(-1)]){let [x,y,z]=proj(p);if(z<.18)continue;g.fillStyle='#ff872e';g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.strokeStyle='#fff';g.stroke()}}
}
function loop(t){if(!paused&&visible&&drag===null&&t-last>32){yaw+=.004;last=t;draw()}requestAnimationFrame(loop)}
function label(){$('#pause').textContent=paused?'Animer le globe':'Suspendre la rotation'}
$('#pause').onclick=()=>{paused=!paused;label()};label()
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.012;drag=e.clientX;draw()}}
c.onpointerup=c.onpointercancel=()=>drag=null
c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){yaw+=e.key==='ArrowLeft'?-.15:.15;draw()}}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(c)
new ResizeObserver(draw).observe(c);draw();requestAnimationFrame(loop)
}
if($('#diag')){
let f=$('#diag'),out=$('output')
f.onchange=()=>out.replaceChildren()
f.onsubmit=e=>{e.preventDefault()
let a=f.elements.goal,b=f.elements.stage,t=['Préparez un plan d’enquête avec trois indicateurs et la population à observer.','Décrivez un parcours utilisateur et réalisez une maquette du principal écran.','Établissez un suivi mensuel des encaissements, dépenses et soldes.','Construisez un programme autour d’un exercice concret et du niveau des participants.'][a.selectedIndex]+' '+['Commencez par un atelier de cadrage pour définir le périmètre et le budget.','Réunissez un échantillon anonymisé et vérifiez les informations manquantes.','Recensez les difficultés actuelles et mesurez le temps perdu sur une semaine.'][b.selectedIndex]
let link=document.createElement('a');link.textContent='Envoyer mon diagnostic par e-mail';link.href=mailDraft('Diagnostic de projet – '+a.value,'Bonjour ISIF Consulting, '+a.value+' — '+b.value+'. '+t);out.replaceChildren(t,document.createElement('br'),link)}
}
if($('#contact')){
let f=$('#contact'),k=new URLSearchParams(location.search).get('service')
f.elements.service.selectedIndex=Math.max(0,['projet','statistique','informatique','finance','formation'].indexOf(k))
f.onsubmit=e=>{e.preventDefault();let a=Object.fromEntries(new FormData(f)),t='Bonjour ISIF Consulting, je suis '+a.person+'.\n'+a.service+' — '+a.message; location.href=mailDraft('Demande – '+a.service,t)};$('#copyMail').onclick=async()=>{if(!f.reportValidity())return;const {person,service,message}=Object.fromEntries(new FormData(f)),text=['Demande – '+service,'','Bonjour ISIF Consulting,','',message.trim(),'',person.trim()].join(String.fromCharCode(10));try{await navigator.clipboard.writeText(text);f.querySelector('output').textContent='Message copié. Collez-le dans un e-mail à contact@isifconsulting.com.'}catch{prompt('Copiez votre message',text)}}
}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Lien copié'}catch{prompt('Copiez ce lien',b.dataset.copy)}})
if($('#edit')){
const f=$('#edit'),out=$('output')
async function save(data){try{let r=await fetch('/api/posts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error((await r.json()).error);location.reload()}catch(e){alert(e.message)}}
f.onsubmit=e=>{e.preventDefault();save({...Object.fromEntries(new FormData(f)),visible:Number(e.submitter?.value||0)})}
f.onreset=()=>{f.elements.id.value='';out.textContent=''}
document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=async()=>{let p=await (await fetch('/api/posts?id='+b.dataset.edit)).json();if(!p?.id)return alert('Veuillez vous reconnecter.');for(let k in p)if(f.elements.namedItem(k))f.elements.namedItem(k).value=p[k];out.textContent='Modification : '+p.title;f.elements.title.focus();f.scrollIntoView()})
document.querySelectorAll('[data-hide]').forEach(b=>b.onclick=()=>{if(confirm('Repasser cette publication en brouillon ?'))save({hide:b.dataset.hide})})
$('#search').oninput=e=>document.querySelectorAll('.row').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
}


function enableShowcase(root){
  const slides=[...root.querySelectorAll('.spot')]
  if(slides.length<2)return
  const nav=root.querySelector('.spot-nav'),count=nav.querySelector('span'),toggle=nav.querySelector('[data-play]')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0,playing=!reduced.matches,visible=false,hover=false,timer,start
  function schedule(){
    clearTimeout(timer)
    toggle.textContent=playing?'Pause':'Lecture'
    toggle.setAttribute('aria-label',playing?'Suspendre le défilement':'Lancer le défilement')
    count.setAttribute('aria-live',playing?'off':'polite')
    if(playing&&visible&&!hover&&!document.hidden)
      timer=setTimeout(()=>move(1,false),6500)
  }
  function move(step,manual=true){
    if(manual)playing=false
    index=(index+step+slides.length)%slides.length
    slides.forEach((slide,i)=>{slide.inert=i!==index;slide.setAttribute('aria-hidden',String(i!==index))})
    count.textContent=(index+1)+' / '+slides.length
    schedule()
  }
  root.classList.add('ready')
  nav.hidden=false
  move(0,false)
  toggle.onclick=()=>{playing=!playing;schedule()}
  nav.querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>move(Number(button.dataset.step)))
  root.addEventListener('focusin',e=>{if(e.target!==toggle){playing=false;schedule()}})
  root.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault()
    const step=e.key==='ArrowRight'?1:-1
    nav.querySelector('[data-step="'+step+'"]').focus({preventScroll:true})
    move(step)
  })
  root.addEventListener('mouseenter',()=>{hover=true;schedule()})
  root.addEventListener('mouseleave',()=>{hover=false;schedule()})
  root.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;clearTimeout(timer)},{passive:true})
  root.addEventListener('touchend',e=>{
    const end=e.changedTouches[0],dx=start?end.clientX-start.clientX:0
    if(start&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY))move(dx<0?1:-1)
    else schedule()
    start=null
  })
  root.addEventListener('touchcancel',()=>{start=null;schedule()})
  document.addEventListener('visibilitychange',schedule)
  reduced.addEventListener('change',()=>{playing=false;schedule()})
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(root)
}
document.querySelectorAll('.showcase').forEach(enableShowcase)
