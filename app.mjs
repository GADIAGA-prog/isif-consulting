const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const writeTo=(subject,body)=>'mailto:contact@isifconsulting.com?subject='+encodeURIComponent(subject.replace(/[
]+/g,' '))+'&body='+encodeURIComponent(body)
const kinds={creation:'Réalisations',formation:'Formations',article:'Articles',annonce:'Annonces'}
const names={creation:'Réalisation',formation:'Formation',article:'Article',annonce:'Annonce'}
const seeds=[
['formation','Collecte et analyse de données','Du questionnaire au tableau de bord','Pour les chargés de suivi-évaluation et les équipes de terrain. Définir une variable, construire un questionnaire, contrôler les doublons et produire un tableau de bord.\n\nExercice final : présenter trois indicateurs à partir d’une enquête et documenter leurs limites. Demandez le programme, les prérequis et la prochaine date.'],
['formation','IA et outils numériques','Automatiser les tâches de bureau','Pour les équipes administratives. Cartographier une tâche répétitive, préparer des données anonymisées, rédiger une consigne, vérifier les résultats et formaliser un circuit de validation.\n\nAtelier : préparer un rapport mensuel à partir d’un tableau de suivi fictif.'],
['formation','Bourse et marchés financiers','Comprendre les ordres et le risque','Initiation pour particuliers et professionnels. Lire une cotation, distinguer les types d’ordres et tenir un journal de simulation.\n\nExercices sur compte de démonstration uniquement. Les placements comportent un risque de perte en capital. Aucun rendement garanti.'],
['creation','Diagnostic de projet ISIF','Outil interactif • Conseil','Cet outil oriente votre demande selon votre objectif et vos ressources. Il propose une première étape et génère un résumé à transmettre à notre équipe. Vos réponses restent dans votre navigateur jusqu’à votre choix de partage.','','/#diagnostic'],
['article','Avant de construire un tableau de bord','Trois questions pour cadrer les indicateurs','Quelle décision doit-on prendre ? Pour un suivi de stock, le seuil de réapprovisionnement aide davantage que le seul nombre de produits.\n\nQui vérifie les données ? Attribuez à chaque indicateur une source, un responsable et une fréquence de contrôle.\n\nQue faire en cas d’écart ? Convenez du seuil, de la personne à prévenir et de la mesure à prendre. Testez ces règles sur un mois connu avant de généraliser le tableau.'],
['creation','SIGARE','Gestion multiscolaire','SIGARE centralise le suivi administratif des établissements. La démonstration peut partir de vos besoins en gestion des effectifs, organisation des dossiers et consolidation des données scolaires.\n\nPour préparer un échange, indiquez le nombre d’établissements concernés et le rapport que vous souhaitez produire.'],
['creation','Solutions RH','Dossiers du personnel et tableaux de bord','Un suivi des agents, des affectations et des mouvements pour les services de ressources humaines.\n\nPrécisez les processus à simplifier, les niveaux de validation et les indicateurs à suivre. Pour une démonstration, utilisez uniquement des exemples fictifs.'],
['creation','DataPro Lab','Collecte et analyse statistique','Du formulaire d’enquête à la restitution des résultats, DataPro Lab réunit les étapes de collecte, de contrôle et d’analyse.\n\nDécrivez votre population cible, le mode de collecte envisagé et les indicateurs attendus.'],
['creation','StreamFlix IA','Plateforme de diffusion vidéo','Une solution pour organiser et présenter des contenus vidéo, notamment des formations et des documentaires.\n\nPour étudier votre projet, précisez le public concerné et les formats de vos vidéos.'],
['creation','Suivi du marché pétrolier','Analyse des prix et des opérations','Application dédiée aux professionnels des produits pétroliers. Présentez les produits, les devises et les éléments de coût à suivre pour cadrer un tableau de bord adapté à vos opérations.']
]
const schema='CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,kind TEXT,title TEXT,subtitle TEXT,body TEXT,image TEXT,link TEXT,visible INTEGER,stamp TEXT)'
const ready=new WeakSet()
async function init(db){
await db.batch([db.prepare(schema),...seeds.map(([k,t,s,b,i='',l=''],j)=>db.prepare('INSERT OR IGNORE INTO posts VALUES (?,?,?,?,?,?,?,?,?)').bind('isif-'+j,k,t,s,b,i,l,1,''))])
}
const nav='<header><div class="wrap bar"><a href="/" aria-label="ISIF Consulting, accueil" class="logo"><img src="/logo.png" alt="ISIF Consulting"></a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav"><a href="/#expertises">Expertises</a><a href="/#realisations">Réalisations</a><a href="/#formations">Formations</a><a href="/#actualites">Actualités</a><a href="/#cabinet">Le cabinet</a></nav><a class="btn" href="/contact">Contact</a></div></header>'
const foot='<footer><div class="wrap bar"><strong>ISIF Consulting · Ouagadougou</strong><a href="tel:+22676251570">+226 76 25 15 70</a> <a href="mailto:contact@isifconsulting.com">contact@isifconsulting.com</a><a href="https://www.facebook.com/profile.php?id=61598356705147" target="_blank" rel="noopener noreferrer">Facebook</a><a href="/admin">Administration</a></div></footer>'
function page(title,content,desc='Études statistiques, logiciels, intelligence financière et formations à Ouagadougou, Burkina Faso.',img='/hero.png',url='/'){
return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safe(title)} | ISIF Consulting</title><meta name="description" content="${safe(desc)}"><meta property="og:title" content="${safe(title)}"><meta property="og:description" content="${safe(desc)}"><meta property="og:image" content="${safe(img)}"><meta property="og:url" content="${safe(url)}"><link rel="icon" href="/logo.png"><link rel="stylesheet" href="/style.css?v=portfolio1"><script src="/site.js?v=email1" defer></script></head><body>${nav}<main>${content}</main>${foot}</body></html>`
}
const share=(p,url,adminOnly=false)=>`<div class="actions">${adminOnly?'<a href="https://wa.me/?text='+encodeURIComponent(p.title+' '+url)+'">WhatsApp</a>':''}<a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a><button data-copy="${safe(url)}">Copier le lien</button></div>`
const symbols=['M6 5h36v38H6z M6 16h36 M6 28h36 M18 5v38 M30 5v38','M24 3v8m0 26v8M3 24h8m26 0h8M11 11h26v26H11zM19 19h10v10H19z','M5 41h38M10 33V19m9 14V8m10 25V23m10 10V12M4 12l14-8 12 11 13-9','M5 23a18 18 0 1 0 36 0 18 18 0 1 0-36 0M12 35l8-16 16-8-8 16z','M9 4h30v40H9zM16 14h16M16 22h16M16 30h9','M2 17l22-11 22 11-22 11zM10 22v12q14 11 28 0V22M45 18v16','M24 25a10 10 0 1 0 0-20 10 10 0 1 0 0 20M6 43q0-15 18-15t18 15M4 8q-6 8 1 14m38-14q6 8-1 14','M22 4a20 20 0 1 0 22 22H22zM28 3v17h17Q44 5 28 3z','M3 8h42v32H3zM19 16v16l13-8z','M24 3Q9 21 9 30a15 15 0 0 0 30 0Q39 21 24 3zM16 30q1 7 8 8']
function graphic(p){return '<div class="graphic"><svg aria-hidden="true" viewBox="0 0 48 48"><path d="'+(symbols[Number(p.id.split('-')[1])]||symbols[4])+'"/></svg></div>'}
const card=p=>`<a class="card ${p.kind}" data-item="${p.id}" href="/p/${p.id}">${p.image?'<img loading="lazy" alt="" src="'+safe(p.image)+'">':graphic(p)}<div><small>${names[p.kind]} ${p.stamp?' · '+p.stamp.slice(0,10).split('-').reverse().join('/') :''}</small><h3>${safe(p.title)}</h3><p>${safe(p.subtitle)}</p><b>${p.kind==='formation'?'Voir le programme':p.kind==='creation'?'Découvrir la solution':'Lire la suite'}</b></div></a>`
function showcase(posts){
  const projects=posts.filter(p=>p.kind==='creation')
  const picks=[
    ['isif-10','Courses hippiques · Android','Comparer les chevaux engagés et consulter les pronostics, même hors ligne. Les estimations ne garantissent aucun gain.',writeTo('Demande d’accès à ParisPromax','Bonjour ISIF Consulting, je souhaite accéder à ParisPromax sur Android.'),'Demander l’accès par e-mail','M9 43h31M13 39c1-8 10-11 11-20l-5 5-9 3-4-5 10-13 1-6 6 5C37 8 42 21 39 39H13M20 13h1M10 21h1M27 12q10 7 7 20'],
    ['isif-8','Vidéo à la demande','Découvrez les séries et les films du catalogue, dont Yennenga, la naissance d’un royaume.','https://streamflix-ia.onrender.com/','Ouvrir StreamFlix IA','M4 9h40v30H4zM19 16l12 8-12 8zM10 9v30M38 9v30M4 19h6M4 29h6M38 19h6M38 29h6'],
    ['isif-3','Conseil · Outil gratuit','Répondez à deux questions pour définir la première étape de votre projet et obtenir un résumé à partager.','/#diagnostic','Faire le diagnostic',symbols[3]]
  ]
  const slides=picks.flatMap(([id,tag,copy,url,label,path])=>{
    const p=projects.find(x=>x.id===id)
    if(!p)return []
    if(p.link){url=p.link;if(id==='isif-10')label='Accéder à ParisPromax'}
    return [`<article class="spot" data-project="${id}" aria-label="${safe(p.title)}">
      <div><small>${tag}</small><h3>${safe(p.title)}</h3><p>${copy}</p>
      <div class="actions"><a class="btn" href="${safe(url)}"${url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a><a href="/p/${id}">Voir la fiche</a></div></div>
      <svg aria-hidden="true" viewBox="0 0 260 200" fill="none" stroke="currentColor">
        <g transform="rotate(-24 130 100)" opacity=".38"><ellipse cx="130" cy="100" rx="144" ry="63"/><ellipse cx="130" cy="100" rx="144" ry="77"/><circle cx="274" cy="100" r="5" fill="currentColor"/></g>
        <circle cx="130" cy="100" r="86" stroke-dasharray="2 6"/><circle cx="130" cy="100" r="72" fill="#042e28" stroke-width="2"/>
        <path transform="translate(82 52) scale(2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${path}"/>
      </svg></article>`]
  })
  if(!slides.length)return `<div class="grid">${projects.map(card).join('')||'Catalogue en préparation.'}</div>`
  return `<div class="showcase" role="region" aria-label="Réalisations à la une" aria-roledescription="carrousel">
    <div class="spots">${slides.join('')}</div>
    <div class="spot-nav" hidden><button type="button" data-play>Pause</button>
    <span aria-live="off"></span><button type="button" data-step="-1" aria-label="Réalisation précédente">←</button>
    <button type="button" data-step="1" aria-label="Réalisation suivante">→</button></div></div>
    <details class="portfolio"><summary>Voir toutes nos réalisations (${projects.length})</summary><div class="grid">${projects.map(card).join('')}</div></details>`
}
function home(posts){
const grid=(...types)=>posts.filter(p=>types.includes(p.kind)).map(card).join('')||'<p>Le catalogue sera bientôt actualisé. <a href="/contact">Contactez le cabinet</a></p>'
return `<section id="accueil" class="hero"><div class="wrap split"><div><small>Cabinet de conseil · Burkina Faso</small><h1>Des données aux décisions,<br><em>un impact durable.</em></h1><p>À Ouagadougou, nous aidons les entreprises et les institutions à mener leurs études, concevoir leurs logiciels et former leurs équipes.</p><div class="actions"><a class="btn" href="#diagnostic">Diagnostiquer mon besoin</a><a href="#realisations">Nos réalisations</a></div></div><div class="scene"><canvas tabindex="0" aria-label="Globe interactif en 3D. Glissez ou utilisez les flèches pour le tourner."></canvas><button id="pause">Suspendre la rotation</button></div></div></section>
<section class="wrap" id="expertises"><small>Nos expertises</small><h2>Que souhaitez-vous accomplir ?</h2><div class="grid services"><article><h3>Mesurer et comprendre</h3><p>Enquêtes, contrôle qualité, analyse de données et suivi-évaluation.</p><b>Livrables</b><p>Base documentée, tableau de bord et rapport d’analyse.</p></article><article><h3>Numériser vos métiers</h3><p>Conception de logiciels, plateformes de collecte et automatisation de tâches.</p><b>Livrables</b><p>Prototype, application et guide de prise en main.</p></article><article><h3>Piloter vos finances</h3><p>Analyse financière, suivi budgétaire et formation aux marchés.</p><b>Livrables</b><p>Modèle de trésorerie, indicateurs et supports pédagogiques.</p></article></div></section>
<section class="tint" id="realisations"><div class="wrap"><small>Conceptions du cabinet</small><h2>Nos réalisations</h2>${showcase(posts)}</div></section>
<section class="wrap" id="formations"><small>Apprendre par la pratique</small><h2>Nos formations</h2><p>Choisissez un programme et demandez les dates, le tarif et les modalités d’inscription.</p><div class="grid">${grid('formation')}</div></section>
<section id="diagnostic" class="dark"><div class="wrap split"><div><small>Orientation gratuite</small><h2>Votre diagnostic de projet</h2><p>Deux questions pour identifier le premier livrable utile. Vos réponses restent sur cet appareil tant que vous ne les partagez pas.</p></div><form id="diag"><label>Votre priorité<select name="goal"><option>Étude statistique</option><option>Application métier</option><option>Suivi financier</option><option>Formation</option></select></label><label>Votre point de départ<select name="stage"><option>Une idée à préciser</option><option>Des documents ou données disponibles</option><option>Un dispositif à améliorer</option></select></label><button class="btn">Obtenir ma recommandation</button><output aria-live="polite"></output></form></div></section>
<section id="actualites" class="wrap"><small>Le journal du cabinet</small><h2>Articles et annonces</h2><div class="grid">${grid('annonce','article')}</div></section>
<section class="tint" id="cabinet"><div class="wrap split"><img class="photo" src="/hero.png" loading="lazy" alt="Illustration d’une équipe analysant des données"><div><small>Le cabinet</small><h2>Un partenaire à Ouagadougou</h2><p>ISIF Consulting SARL accompagne les entreprises, les institutions publiques, les ONG et les particuliers en ingénierie statistique, informatique et financière.</p><p>Nous cadrons votre besoin, testons une première solution avec les utilisateurs et formons vos équipes à son utilisation.</p><a class="btn" href="/contact">Parler à notre équipe</a></div></div></section>`
}
const contact=`<section class="wrap split"><div><small>Ouagadougou · Burkina Faso</small><h2>Parlons de votre projet</h2><p>Précisez votre objectif et le délai souhaité. Évitez de communiquer des données confidentielles.</p><p><a href="tel:+22676251570">+226 76 25 15 70</a><br><a href="mailto:contact@isifconsulting.com">contact@isifconsulting.com</a></p><a href="https://www.facebook.com/profile.php?id=61598356705147" target="_blank" rel="noopener noreferrer">Facebook</a></div><form id="contact" action="mailto:contact@isifconsulting.com" method="post"><label>Nom et prénom<input name="person" required maxlength="100"></label><label>Votre besoin<select name="service"><option>Projet</option><option>Statistique</option><option>Informatique</option><option>Finance</option><option>Formation</option></select></label><label>Message<textarea name="message" rows="6" required maxlength="1400"></textarea></label><p>Votre messagerie ouvrira un brouillon adressé à contact@isifconsulting.com. Vérifiez-le puis cliquez sur « Envoyer ».</p><div class="actions"><button class="btn">Préparer mon e-mail</button><button type="button" id="copyMail">Copier le message</button><output role="status"></output></div></form></section>`

function admin(posts,origin){
return `<section class="wrap"><small>ISIF Consulting · Espace privé</small><h2>Publications</h2><a href="/logout">Se déconnecter</a><div class="grid manage"><form id="edit"><h3>Éditeur</h3><input type="hidden" name="id"><label>Rubrique<select name="kind">${Object.entries(names).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}</select></label><label>Titre<input required name="title" maxlength="120"></label><label>Résumé • dates, durée et tarif si applicable<input name="subtitle" required maxlength="240"></label><label>Contenu<textarea name="body" required rows="9" maxlength="18000"></textarea></label><label>Adresse HTTPS du visuel (facultatif)<input name="image" type="url"></label><label>Lien de démonstration ou d’inscription (facultatif)<input name="link"></label><div class="actions"><button class="btn" value="1">Publier</button><button value="0">Garder en brouillon</button><button type="reset">Nouvelle fiche</button></div><output role="status"></output></form><div><h3>Catalogue et journal</h3><p>${posts.filter(p=>p.visible).length} en ligne · ${posts.filter(p=>!p.visible).length} hors ligne</p><label>Rechercher<input id="search" type="search"></label>${posts.map(p=>`<article class="row"><small>${names[p.kind]} · ${p.visible?'En ligne':'Brouillon'}</small><h3>${safe(p.title)}</h3><div class="actions"><button data-edit="${p.id}">Modifier</button>${p.visible?'<a href="/p/'+p.id+'">Voir</a><button data-hide="'+p.id+'">Retirer du site</button>':''}</div>${p.visible?share(p,origin+'/p/'+p.id,true):''}</article>`).join('')}</div></div></section>`
}
const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','content-security-policy':"default-src 'self'; img-src 'self' https:; style-src 'self'; script-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'self'"}
const html=(s,status=200)=>new Response(s,{status,headers})
const json=(obj,status=200)=>Response.json(obj,{status,headers:{'cache-control':'no-store'}})
const validUrl=v=>{if(!v)return true;if(typeof v!=='string')return false;try{let u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&v.length<1800}catch{return false}}
export default {async fetch(req,env){
let u=new URL(req.url),path=u.pathname,origin=u.origin,db=env.DB
if(Object.hasOwn(files,path)){let [mime,base]=files[path];return new Response(Uint8Array.from(atob(base),c=>c.charCodeAt(0)),{headers:{'content-type':mime,'cache-control':'public,max-age=300'}})}
let owner=env.LOCAL?env.ADMIN:!!env.OWNER_EMAIL&&!!req.headers.get('oai-authenticated-user-id')&&req.headers.get('oai-authenticated-user-email')?.toLowerCase()===env.OWNER_EMAIL.toLowerCase()
if(path==='/logout')return Response.redirect(origin+'/signout-with-chatgpt?return_to=%2F',302)
if(path==='/admin'&&!owner)return html(page('Connexion','<section class="wrap"><h2>Administration</h2><p>Accès réservé au responsable du cabinet.</p><a class="btn" target="_top" href="/signin-with-chatgpt?return_to=%2Fadmin">Se connecter avec ChatGPT</a></section>'),403)
if(path.startsWith('/api/')&&!owner)return json({error:'Accès réservé'},403)
if(req.method!=='GET'&&(req.method!=='POST'||path!=='/api/posts'||req.headers.get('origin')!==origin||!req.headers.get('content-type')?.startsWith('application/json')))return json({error:'Requête refusée'},403)
if(path==='/contact'||path==='/contact.html')return html(page('Contact',contact,undefined,origin+'/hero.png',origin+'/contact'))
if(!ready.has(db)){await init(db);ready.add(db)}
if(path==='/api/posts'){
if(req.method==='GET')return json(await db.prepare('SELECT * FROM posts WHERE id=?').bind(u.searchParams.get('id')).first())
const p=await req.json().catch(()=>null)
if(!p||typeof p!=='object')return json({error:'Données invalides'},400)
if(typeof p.hide==='string'&&p.hide){await db.prepare('UPDATE posts SET visible=0 WHERE id=?').bind(String(p.hide)).run();return json({ok:true})}
if(!Object.hasOwn(kinds,p.kind)||!['title','subtitle','body'].every((k,i)=>typeof p[k]==='string'&&p[k].trim()&&p[k].length<=[120,240,18000][i])||!validUrl(p.image)||!(validUrl(p.link)||p.link==='/#diagnostic')||p.id&&!/^(isif-\d+|[a-f0-9-]{36})$/.test(p.id))return json({error:'Vérifiez les textes et les liens HTTPS.'},400)
let id=p.id||crypto.randomUUID()
await db.prepare('INSERT OR REPLACE INTO posts VALUES (?,?,?,?,?,?,?,?,?)').bind(id,p.kind,p.title.trim(),p.subtitle.trim(),p.body.trim(),p.image||'',p.link||'',p.visible===1?1:0,new Date().toISOString()).run()
return json({id})
}
if(path.startsWith('/p/')){
const p=await db.prepare('SELECT * FROM posts WHERE id=? AND visible=1').bind(path.slice(3)).first()
if(p)return html(page(p.title,`<section class="wrap story"><small>${names[p.kind]} · ISIF Consulting</small><h1>${safe(p.title)}</h1><h3>${safe(p.subtitle)}</h3>${p.image?'<img class="photo" src="'+safe(p.image)+'" alt="">':''}<p class="body">${safe(String(p.body||'').replace(/(?:sur|via|par) WhatsApp/gi,'par e-mail'))}</p><div class="actions">${p.link?'<a class="btn" href="'+safe(p.link)+'">'+(p.kind==='formation'?'S’inscrire':'Accéder au projet')+'</a>':''}<a href="${safe(writeTo((p.kind==='formation'?'Préinscription : ':'Renseignements : ')+p.title,'Bonjour ISIF Consulting, je souhaite '+(p.kind==='formation'?'me préinscrire à la formation ':'en savoir plus ' + 'sur ')+p.title+'.'))}">${p.kind==='formation'?'Me préinscrire par e-mail':'Écrire à ISIF par e-mail'}</a></div><hr><b>Partager</b>${share(p,origin+path)}</section>`,p.subtitle,p.image||origin+'/hero.png',origin+path))
}
if(path==='/admin')return html(page('Administration',admin((await db.prepare('SELECT * FROM posts ORDER BY stamp DESC').all()).results,origin)))
if(path==='/'||path==='/index.html')return html(page('Conseil, ingénierie et formation',home((await db.prepare('SELECT id,title,subtitle,image,kind,stamp,link FROM posts WHERE visible=1 ORDER BY stamp DESC').all()).results),undefined,origin+'/hero.png',origin+'/'))
return html(page('Page introuvable','<section class="wrap"><h2>Page indisponible</h2><a href="/">Retour à l’accueil</a></section>'),404)
}}


