
const P=(nom,marque,prix,ancien,categorie='Chaussures',tailles='36,37,38,39,40,41,42,43,44')=>({nom,marque,categorie,prix,ancien,tailles,description:'Décrivez votre produit ici.',image:'',image2:'',bestseller:true,alaffiche:true});
const C=n=>({nom:n,image:''});
const DEF={
general:{nom:'MA MARQUE',logo:'',couleur:'#CA0808',whatsapp:'',copyright:'© Ma Marque 2026',neige:true},
menu:['Chaussures','Doudounes & Vestes','Vêtements','Lacets & Chaussettes','Suivre ma commande','FAQ'],
bandeau:['Livraison rapide','Paiement sécurisé','Support 7j/7','Satisfait ou remboursé'],
bannieres:[{badge:'Offre de Noël',haut:'Jusqu’à',grand:'-30 %',bas:'sur tout le site',bouton:'J’en profite',finOffre:'2026-12-31T23:59',image:''},{badge:'Nouveautés',haut:'Code NOEL10',grand:'-10 %',bas:'sur les sneakers',bouton:'Découvrir',finOffre:'2026-12-31T23:59',image:''}],
produits:[P('Sneaker Nuage','Marque A',84.9,129.9),P('Sneaker Rétro','Marque A',79.9,119.9),P('Runner Urbain','Marque B',89.9,139.9),P('Doudoune Polaire','Marque B',149.9,199.9,'Doudounes & Vestes','S,M,L,XL'),P('Veste Imperméable','Marque C',69.9,99.9,'Doudounes & Vestes','S,M,L,XL'),P('Sweat Basique','Marque C',49.9,69.9,'Vêtements','S,M,L,XL'),P('Chaussettes','Marque A',12.9,0,'Lacets & Chaussettes',''),{...P('Casquette Logo','Marque A',24.9,34.9,'Vêtements','Unique'),bestseller:false,alaffiche:false},{...P('Pantalon Cargo','Marque B',59.9,79.9,'Vêtements','S,M,L,XL'),bestseller:false,alaffiche:false}],
titres:{meilleures:'Nos best-sellers',videos:'Vu sur TikTok',collections:'Nos collections',sneakers:'Nos sneakers',affiche:'Nos coups de cœur',tenue:'Crée ta tenue',avis:'La prochaine photo, c’est toi !',noteAvis:'Les avis de nos clients',saisons:'À chaque saison sa collection',marques:'Nos marques',newsletter:'Soyez au courant de nos promotions !'},
videos:[C('Déballage 1'),C('Déballage 2'),C('Déballage 3'),C('Déballage 4')],
collections:[C('Chaussures'),C('Doudounes & Vestes'),C('Vêtements')],
saisons:[{nom:'Prêts pour l’hiver',texte:'Le chaud sans sacrifier le style.',image:''},{nom:'La veste qui fait la tenue',texte:'Les pièces légères de mi-saison.',image:''}],
histoire:{titre:'La culture sneaker, sans compromis',texte:'Chaque paire est sélectionnée à la main.',image:''},
manifeste:{surtitre:'Depuis le premier drop',texte:'La culture sneaker, sans compromis.'},
avis:[{auteur:'Prénom du client',texte:'Ajoutez ici un vrai avis reçu.',image:''}],
marques:[C('Marque A'),C('Marque B'),C('Marque C'),C('Marque D')],
membre:{titre:'Rejoins le club',texte:'Crée ton compte pour suivre tes commandes.'},
piedDePage:['Contact','Mentions légales','CGV','Confidentialité','Livraison','Remboursement'],
panier:{articlesPourCadeau:2,cadeau:'Chaussettes offertes',code:'NOEL10',remisePourcent:10,couleurs:[{nom:'Blanc',teinte:'#ffffff'},{nom:'Noir',teinte:'#151515'},{nom:'Rouge',teinte:'#CA0808'},{nom:'Gris',teinte:'#8d8d8d'}]},
sections:{tenue:true,bandeau:true,bannieres:true,meilleures:true,videos:true,collections:true,sneakers:true,affiche:true,avis:true,saisons:true,histoire:true,marques:true,manifeste:true,membre:true,newsletter:true,popup:true}
};
Object.assign(DEF,{textes:{slogan:'Lifestyle, sneakers & streetwear.',tiktok:'@ma_marque',sousTikTok:'Unboxings et réactions honnêtes. Sans filtre.',choisis:'Choisis ta marque',preuve:'Votre note clients'},
menu:['Chaussures','Doudounes & Vestes','Vêtements','Lacets & Chaussettes'].map((nom,i)=>({nom,sous:i<3?['Marque A','Marque B','Marque C']:[]})),
videos:[1,2,3,4].map(n=>({nom:'Déballage '+n,image:'',video:''})),
faq:[{question:'Quels sont les délais de livraison ?',reponse:'À compléter.'},{question:'Comment faire un retour ?',reponse:'À compléter.'}],
pages:['Mentions légales','CGV','Confidentialité','Livraison','Remboursement'].map(nom=>({nom,contenu:'Texte à compléter.'}))});
delete DEF.piedDePage;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
Object.assign(DEF,{extras:{},adj:{},ordre:['bannieres','meilleures','videos','collections','sneakers','affiche','avis','saisons','histoire','marques','manifeste','membre','newsletter']});
let D={...structuredClone(DEF),...get('site',{})},cart=get('cart',[]),users=get('users',{}),me=get('me',null),tab='',sz=get('sz',[]),sort='',slide=0,off=0,msg='';
if(window.SHOP&&SHOP.length){const av=get('sh_h',[]),g=[];cart.forEach((i,n)=>{const k=SHOP.findIndex(p=>p.handle==av[i]);if(k>=0)g.push([k,sz[n]||''])});cart=g.map(x=>x[0]);sz=g.map(x=>x[1]);set('cart',cart);set('sz',sz);set('sh_h',SHOP.map(p=>p.handle));D.produits=SHOP}
D.titres.tenue??='Crée ta tenue';D.sections.tenue??=true;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const eur=n=>Number(n).toFixed(2).replace('.',',')+' €';
const URLS={},src=v=>v?.startsWith('idb:')?URLS[v]||'':v||'',key=v=>v.slice(-48),isV=v=>/^idb:v|^data:video|\.(mp4|webm|mov)(\?|$)/i.test(v);
const st=v=>{const a=D.adj[key(v)]||{},p=`${a.x??50}% ${a.y??50}%`;return `object-fit:${a.f?'contain':'cover'};object-position:${p};`+(a.z>1?`transform:scale(${a.z});transform-origin:${p}`:'')};
const media=(v,alt='',c='')=>{const x=`class="${c}" data-m="${e(key(v))}" style="${st(v)}" src="${e(src(v))}"`;return isV(v)?`<video ${x} autoplay muted loop playsinline></video>`:`<img ${x} loading="lazy" decoding="async" alt="${e(alt)}">`};
const pic=(u,t,c='',u2)=>`<div class="pic ${c}">${u?media(u,t)+(u2?media(u2,'','alt'):''):`<h3>${e(t)}</h3>`}</div>`;
const photosAvis=()=>{const l=(D.extras.avis||[]).filter(x=>x.media);return l.length?l.map(x=>({image:x.media,texte:x.texte||'',auteur:''})):D.avis};
const gal=k=>{const l=(k=='avis'?[]:D.extras[k]||[]).filter(x=>x.media);return l.length?`<div class="gal">${l.map(x=>`<figure>${pic(x.media,x.texte)}<figcaption>${e(x.texte)}</figcaption></figure>`).join('')}</div>`:''};
const db=new Promise((ok,ko)=>{const r=indexedDB.open('boutique',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>ok(r.result);r.onerror=ko});
db.catch(()=>{});
const tx=async(mode,f)=>{const d=await db;return new Promise((ok,ko)=>{const t=d.transaction('m',mode),r=f(t.objectStore('m'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=ko})};
async function restore(){try{const k=await tx('readonly',s=>s.getAllKeys()),v=await tx('readonly',s=>s.getAll());k.forEach((x,i)=>URLS[x]=URL.createObjectURL(v[i]))}catch{}}
async function store(f){const vid=f.type.startsWith('video');if(f.size>60e6){msg='Fichier trop lourd (60 Mo maximum).';return ''}let b=f;
if(!vid&&f.type!='image/gif')try{const m=await createImageBitmap(f),r=Math.min(1,1600/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=m.width*r;c.height=m.height*r;c.getContext('2d').drawImage(m,0,0,c.width,c.height);b=await new Promise(o=>c.toBlob(o,'image/webp',.85))}catch{msg='Image illisible (essayez JPG ou PNG).';return ''}
const id='idb:'+(vid?'v':'i')+Date.now()+Math.random().toString(36).slice(2,6);URLS[id]=URL.createObjectURL(b);try{await tx('readwrite',s=>s.put(b,id))}catch{msg='Média non conservé : stockage indisponible.'}return id}
const logo=()=>D.general.logo?`<img src="${e(src(D.general.logo))}" alt="${e(D.general.nom)}">`:`<span class="logo">${e(D.general.nom)}</span>`;
const price=p=>`<p><b>${eur(p.prix)}</b> ${p.ancien>p.prix?`<s>${eur(p.ancien)}</s> -${Math.round(100-p.prix/p.ancien*100)}%`:''}</p>`;
/* Vignettes : le navigateur choisit la taille Shopify adaptée à l'écran */
const vignette=h=>h.replace(/src="([^"]*\/cdn\/shop\/[^"]*?[?;]width=)(\d+)([^"]*)"/g,(m,debut,l,fin)=>`sizes="(min-width:1000px) 360px, 60vw" srcset="${[360,540,750,1000].map(n=>debut+n+fin+' '+n+'w').join(', ')}" ${m}`);
const card=p=>`<a class="card" href="#produit-${D.produits.indexOf(p)}">${vignette(pic(p.image,p.nom,'',p.image2))}${p.ancien>p.prix?'<span class="promo">Promo</span>':''}<h3>${e(p.nom)}</h3><small>${e(p.categorie)}</small>${price(p)}</a>`;
const slug=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const sub=m=>m.sous.map(x=>`<a href="#c-${slug(m.nom+' '+x)}">${e(x)}</a>`).join('');
const total=()=>cart.reduce((t,i)=>t+(D.produits[i]?.prix||0),0)*(1-off/100);
const saveCart=()=>{set('cart',cart);set('sz',sz)};
const wrap=(t,h)=>`<section><h2>${e(t)}</h2>${h}</section>`;
const box=(t,h)=>wrap(t,`<div class="box">${h}</div>`);
let cmsg='',last='',auth='in',ctab='cmd';
const sum=()=>cart.reduce((t,i)=>t+(D.produits[i]?.prix||0),0);
const lines=()=>Object.values(cart.reduce((m,i,k)=>{const t=sz[k]||'';(m[i+'|'+t]||={i,t,n:0}).n++;return m},{}));
const inp=(id,ph,v='',t='text')=>`<input id="${id}" type="${t}" placeholder="${ph}" aria-label="${ph}" value="${e(v)}">`;
const coords=u=>inp('nom2','Nom complet',u?.nom)+inp('tel','Téléphone',u?.tel,'tel')+inp('adr','Adresse',u?.adr)+`<div class="grid two">${inp('cp','Code postal',u?.cp)}${inp('ville','Ville',u?.ville)}</div>`;
const read=()=>Object.fromEntries([['nom','#nom2'],['tel','#tel'],['adr','#adr'],['cp','#cp'],['ville','#ville']].map(([k,id])=>[k,$(id).value.trim()]));
const waLink=m=>'https://wa.me/'+D.general.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(m);
const steps=()=>`<div class="steps">${['Confirmée','Préparation','Expédiée','Livrée'].map((x,k)=>`<span class="${k<2?'on':''}">${x}</span>`).join('')}</div>`;
const cadeauOk=()=>{const g=D.panier,eu=+(g.montantCadeau??150),but=eu>0?eu:+g.articlesPourCadeau;return !!g.cadeau&&but>0&&cart.length>0&&(eu>0?sum():cart.length)>=but};
/* Couleur de l’article offert, choisie par le client */
let kdoC=get('kdoC','');
const couleursKdo=()=>(D.panier.couleurs||[]).filter(c=>c.nom?.trim());
const choixKdo=()=>{const l=couleursKdo();return l.length==1?l[0]:l.find(c=>c.nom==kdoC)};
const nomKdo=()=>D.panier.cadeau+(choixKdo()?' – couleur '+choixKdo().nom:'');
let kdoTout=false;
const kdoImg=c=>c?.image?media(c.image):!c&&D.panier.offert?.image?media(D.panier.offert.image):`<svg viewBox="0 0 24 24" style="width:76%;height:76%;fill:${e(c?.teinte||'#ccc')};stroke:#777;stroke-width:.8"><path d="${/chaussette/i.test(D.panier.cadeau)?'M9 2h7v10l-5 7a3.5 3.5 0 0 1-6-4l4-5z':'M4 9h16v12H4zM3 6h18v3H3z'}"/></svg>`;
const kdoChoix=()=>{const l=couleursKdo(),s=choixKdo(),n=l.length-2;if(!l.length&&!D.panier.offert?.image)return'';
return `<div class="kc"><div class="kc-top"><span class="kc-vue">${kdoImg(s||(D.panier.offert?.image?null:l[0]))}</span><span><b>${e(D.panier.cadeau)}</b><small>${l.length?s?e(s.nom):'Choisis ta couleur':''}</small></span></div><div class="kc-l" role="radiogroup" aria-label="Couleur">${l.map((c,i)=>`<button type="button" role="radio" aria-checked="${c==s}" data-kc="${e(c.nom)}" class="${c==s?'on':''}" ${i>1&&!kdoTout&&c!=s?'hidden':''}><i>${kdoImg(c)}</i><span>${e(c.nom)}</span></button>`).join('')}</div>${n>0?`<button type="button" class="kc-plus" data-kc-plus>${kdoTout?'Voir moins':`Voir les autres coloris (${n})`}</button>`:''}</div>`};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-kc]');if(!b)return;kdoC=b.dataset.kc;set('kdoC',kdoC);
/* mise à jour sur place : le formulaire de commande déjà rempli n’est pas effacé */
$$('[data-kc]').forEach(n=>{const on=n.dataset.kc==kdoC;n.classList.toggle('on',on);n.setAttribute('aria-checked',on)});
const img=choixKdo()?.image||D.panier.offert?.image;$$('.gift.ok .g-ico').forEach(n=>n.innerHTML=img?media(img):'');
if($('#err'))$('#err').textContent=''});
const recap=()=>`<p class="tl">Sous-total <b>${eur(sum())}</b></p>${off?`<p class="tl">Remise ${off} % <b>-${eur(sum()*off/100)}</b></p>`:''}${cadeauOk()?`<p class="tl">${e(D.panier.cadeau)} <b>Offert</b></p>${kdoChoix()}`:''}<h3 class="tl">Total <span>${eur(total())}</span></h3>`;
function cartHTML(){
if(!cart.length)return '<p class="center">Ton panier est vide.</p><p class="center"><a class="btn" href="#c-tout">Découvrir la boutique</a></p>';
const g=D.panier,left=g.articlesPourCadeau-cart.length;
return `<p>${left>0?`Plus que ${left} article(s) pour : ${e(g.cadeau)}`:`${e(g.cadeau)} débloqué`}</p><progress max="${g.articlesPourCadeau}" value="${cart.length}"></progress>${lines().map(l=>{const x=D.produits[l.i],k=l.i+'|'+e(l.t);return `<div class="ln"><span class="th">${x?.image?media(x.image):''}</span><div><b>${e(x?.nom)}</b><small>${l.t?'Taille '+e(l.t):''}</small><span class="qty"><button data-line="${k}" data-d="-1" aria-label="Moins">−</button>${l.n}<button data-line="${k}" data-d="1" aria-label="Plus">+</button><button data-line="${k}" data-d="0">Retirer</button></span></div><b>${eur((x?.prix||0)*l.n)}</b></div>`}).join('')}<div class="news"><input placeholder="Code promo" aria-label="Code promo"><button data-act="code">OK</button></div><small>${e(cmsg)}</small>${recap()}<button class="wide" data-act="buy">Commander</button>`}
function checkout(){if(!cart.length)return box('Commande',cartHTML());
return box('Livraison',`${users[me]?'':'<p>Déjà client ? <a href="#compte"><u>Connecte-toi</u></a></p>'}${coords(users[me])}<h4>Récapitulatif</h4>${lines().map(l=>`<p class="tl">${l.n} × ${e(D.produits[l.i]?.nom)} ${e(l.t)}<b>${eur((D.produits[l.i]?.prix||0)*l.n)}</b></p>`).join('')}${recap()}<p id="err" role="alert"></p>${D.general.whatsapp?'<button class="wide" data-act="wacmd">Commander par WhatsApp</button>':''}<button class="wide k" data-act="confirm">Confirmer (test)</button><small>Paiement non branché : aucune somme n’est débitée.</small>`)}
const thanks=()=>box('Merci !',`<p class="center">Ta commande <b>${e(last)}</b> est enregistrée.</p>${steps()}<p class="center"><a class="btn" href="#suivi">Suivre</a><a class="btn line" href="#c-tout">Continuer mes achats</a></p>`);
function product(i){const x=D.produits[i];if(!x)return wrap('Produit introuvable','');
const t=(x.tailles||'').split(',').map(v=>v.trim()).filter(Boolean);
return `<section><div class="grid pd"><div class="row">${pic(x.image,x.nom)}${x.image2?pic(x.image2,x.nom):''}</div><div><small>${e(x.marque)}</small><h1>${e(x.nom)}</h1>${price(x)}${t.length?`<h4>Taille</h4><input type="hidden" id="size">${t.map(v=>`<button class="line sz" data-size="${e(v)}">${e(v)}</button>`).join('')}`:''}<button class="wide" data-add="${i}">Ajouter au panier</button><p>${e(x.description)}</p><ul>${D.bandeau.map(v=>`<li>${e(v)}</li>`).join('')}</ul></div></div></section>`+wrap('Vous aimerez aussi',row(D.produits.filter(y=>y!=x&&y.categorie==x.categorie).map(card).join('')))}
function page(h){
if(h=='admin')return admin();
if(h=='compte')return account();
if(h.startsWith('produit-'))return product(+h.slice(8));
const m=D.menu.find(m=>'c-'+slug(m.nom)==h);if(m&&m.sous.length)return `<section class="center"><h2 class="br">${e(m.nom)}</h2><p>${e(D.textes.choisis)}</p><br><div class="grid two">${m.sous.map(b=>`<a class="brand" href="#c-${slug(m.nom+' '+b)}">${pic(D.produits.find(x=>x.marque==b&&x.categorie==m.nom&&x.image)?.image,b)}<span class="br">${e(b)}</span></a>`).join('')}</div><a class="btn" href="#c-tout">Tout voir</a></section>`;
if(h.startsWith('c-')){const k=h.slice(2),l=D.produits.filter(p=>k=='tout'||[p.categorie,p.categorie+' '+p.marque,p.marque].map(slug).includes(k));if(sort)l.sort((a,b)=>(a.prix-b.prix)*sort);
return wrap(k.replace(/-/g,' '),`<select id="tri"><option value="">Trier</option><option value="1" ${sort==1?'selected':''}>Prix croissant</option><option value="-1" ${sort==-1?'selected':''}>Prix décroissant</option></select>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<p class="center">Aucun produit ici pour le moment.</p>'}`)}
if(h=='panier')return box('Mon panier',cartHTML());
if(h=='commande')return checkout();
if(h=='merci')return thanks();
if(h=='suivi')return box('Suivre ma commande',inp('num','Numéro de commande (CMD…)',last)+'<button class="wide" data-act="track">Suivre</button><div id="found" role="status"></div>');
if(h=='faq')return box('FAQ',D.faq.map(f=>`<details><summary>${e(f.question)}</summary><p>${e(f.reponse)}</p></details>`).join(''));
if(h=='contact')return box('Contact',inp('nom2','Nom')+inp('mail','Email','','email')+'<textarea id="mes" rows="5" placeholder="Message"></textarea><button class="wide" data-act="send">Envoyer par WhatsApp</button><p id="err" role="alert"></p>');
const g=D.pages.find(x=>'p-'+slug(x.nom)==h);if(g)return box(g.nom,`<p style="white-space:pre-line">${e(g.contenu)}</p>`);
return home()}
const row=h=>`<div class="row">${h}</div><div class="arrows"><button data-move="-1" aria-label="Précédent">←</button><button data-move="1" aria-label="Suivant">→</button></div>`;
const sec=(k,h,c='reveal')=>D.sections[k]?`<section class="${c}" id="${k}">${h}</section>`:'';
const br=t=>e(t).replace(/(\S+)(\s+[!?])?$/,'<span class="br">$1</span>$2');
const title=k=>`<h2>${br(D.titres[k])}</h2>`;
function home(){
const T=D.titres,X=D.textes,brands=[...new Set(D.produits.filter(p=>p.categorie=='Chaussures').map(p=>p.marque))];if(!brands.includes(tab))tab=brands[0];
const list=k=>`<div class="hd">${title(k)}<a href="#c-tout">Tout afficher</a></div>`+row(D.produits.filter(p=>k=='meilleures'?p.bestseller:p.alaffiche).map(card).join(''));
const all='<a class="btn" href="#c-tout">Voir tout le catalogue</a>';
/* Coups de cœur : en grand le produit coché le plus cher, puis quatre autres en partant de la fin du catalogue */
const coups=()=>{const l=D.produits.filter(p=>p.alaffiche),g=l.reduce((m,p)=>!m||+p.prix>+m.prix?p:m,null),c=g?[g,...l.filter(p=>p!==g).reverse().slice(0,4)]:[];
return `${title('affiche')}<p class="cdc-s">Les pièces qu’on a envie de porter tout de suite.</p><div class="cdc">${c.map(card).join('')}</div><p class="center">${all}</p>`};
return (D.sections.bandeau?`<div class="tick"><div>${(D.bandeau.map(e).join(' • ')+' • ').repeat(6)}</div></div>`:'')+
sec('bannieres',D.bannieres.map((b,i)=>`<div class="slide ${i==slide?'on':''}" >${b.image?`<div class="bgm">${media(b.image)}</div>`:''}<div class="bf"><span class="xm">${e(b.badge)}</span><h3>${e(b.haut)}</h3><div class="big">${e(b.grand)}</div><h3>${e(b.bas)}</h3></div><p class="cd">Fin dans <span data-end="${e(b.finOffre)}"></span></p><button data-go="meilleures">${e(b.bouton)} →</button><p class="proof"><span class="st">★★★★★</span> ${e(X.preuve)}</p></div>`).join(''),'hero')+
sec('meilleures',list('meilleures'))+
sec('tenue',`${title('tenue')}<p class="tn-s">De la casquette aux sneakers : choisis chaque pièce et ajoute toute ta tenue au panier en une fois.</p><ma-tenue></ma-tenue><p class="center"><a class="tn-lien" href="#ma-tenue">Voir des idées de tenues</a></p>`)+
sec('videos',`<p class="center"><b>${e(X.tiktok)}</b></p>${title('videos')}<p class="center">${e(X.sousTikTok)}</p><div class="row">${D.videos.map(v=>`<div class="tt"><span>● Vu sur TikTok</span>${v.video||v.image?`<div class="tall clip">${media(v.video||v.image).replace('<video','<video controls')}</div>`:pic('','▶','tall')}<a class="btn" href="#c-tout">${e(v.nom)}</a></div>`).join('')}</div><p class="center"><button class="k follow">Suis-nous ${e(X.tiktok)}</button></p>`)+
sec('collections',title('collections')+`<div class="grid">${D.collections.map(c=>`<a class="col" href="#c-${slug(c.nom)}">${pic(c.image,'')}<span class="br">${e(c.nom)}</span></a>`).join('')}</div>`)+
sec('sneakers',title('sneakers')+`<div class="tabs">${brands.map(b=>`<button data-tab="${e(b)}" class="${b==tab?'on':''}">${e(b)}</button>`).join('')}</div>`+row(D.produits.filter(p=>p.marque==tab&&p.categorie=='Chaussures').map(card).join(''))+`<p class="center"><a class="btn k" href="#c-chaussures-${slug(tab)}">Voir plus</a></p>`)+
sec('affiche',coups())+
sec('avis',title('avis')+`<p class="center"><span class="st">★★★★★</span> <b>${e(X.preuve)}</b><br>${e(T.noteAvis)}</p><div class="row">${photosAvis().map(a=>`<div class="card rev">${pic(a.image,'Photo client')}<div><span class="st">★★★★★</span><p>${e(a.texte)}</p><b>${e(a.auteur)}</b></div></div>`).join('')}</div>`)+
sec('saisons',title('saisons')+`<div class="grid">${D.saisons.map(x=>`<div>${pic(x.image,x.nom)}<h3>${e(x.nom)}</h3><p>${e(x.texte)}</p><a class="btn" href="#c-${slug(D.menu[1]?.nom)}">Voir la collection</a></div>`).join('')}</div>`)+
sec('histoire',`<div class="grid">${pic(D.histoire.image,'Votre photo')}<div><h2>${br(D.histoire.titre)}</h2><p>${e(D.histoire.texte)}</p>${all}</div></div>`)+
sec('marques',title('marques')+`<div class="grid two">${D.marques.slice(0,4).map(m=>{const l=D.produits.filter(p=>p.marque==m.nom);return `<a class="mq" href="#c-${slug(m.nom)}"><div><em>${e(m.nom)}</em><small>${l.length} modèles</small>${(m.image?[m]:l.filter(p=>p.image).slice(0,3)).map(p=>media(p.image)).join('')}</div><h3>Collection ${e(m.nom)}</h3><u>Découvrir la collection →</u></a>`}).join('')}</div>`)+
sec('manifeste',`<p>${e(D.manifeste.surtitre)}</p><h2 class="huge"><span class="br">${e(D.general.nom.split(' ')[0])}</span> ${e(D.general.nom.split(' ').slice(1).join(' '))}</h2><p>${e(D.manifeste.texte)}</p>${all}`,'reveal center')+
sec('membre',`<h2>${br(D.membre.titre)}</h2><p>${e(D.membre.texte)}</p><a class="btn" href="#compte">Créer un compte</a><a class="btn line" href="#compte">Se connecter</a>`,'reveal center')+
sec('newsletter',`<div class="env">✉</div>${title('newsletter')}<div class="news"><input type="email" placeholder="Entrez votre email"><button data-act="news">S’inscrire</button></div>`)+
`<section class="center soc"><p>Suis-nous</p><button class="k" aria-label="TikTok">♪</button><button class="k" aria-label="Instagram">◎</button></section><footer><details><summary>Contact</summary><a href="#contact">Nous contacter</a></details><details><summary>À propos</summary><a href="#suivi">Suivre ma commande</a><a href="#faq">FAQ</a>${D.pages.map(g=>`<a href="#p-${slug(g.nom)}">${e(g.nom)}</a>`).join('')}</details><a href="#admin">Administration</a><small>${e(D.general.copyright)}</small></footer>`}
function account(){const u=users[me],on=b=>b?'on':'';
if(!u)return box('Espace client',`<div class="tabs"><button data-auth="in" class="${on(auth=='in')}">Connexion</button><button data-auth="up" class="${on(auth=='up')}">Créer un compte</button></div><input id="nom" placeholder="Prénom et nom" ${auth=='in'?'hidden':''}>${inp('mail','Email','','email')}${inp('mdp','Mot de passe (6 caractères minimum)','','password')}<button class="wide" data-act="${auth}">${auth=='in'?'Se connecter':'Créer mon compte'}</button><p role="alert">${e(msg)}</p>`);
return box('Espace client',`<div class="ln"><span class="av">${e(u.nom[0])}</span><div><b>${e(u.nom)}</b><small>${e(me)}</small></div></div><div class="tabs"><button data-ctab="cmd" class="${on(ctab=='cmd')}">Commandes (${u.cmd.length})</button><button data-ctab="info" class="${on(ctab=='info')}">Mes infos</button></div>${ctab=='cmd'?u.cmd.map(c=>`<details><summary>${e(c.num)}, ${eur(c.total)}</summary><p>${e(c.date)} : ${e(c.liste)}</p>${steps()}</details>`).join('')||'<p class="center">Aucune commande pour le moment.<br><a class="btn" href="#c-tout">Voir la boutique</a></p>':coords(u)+'<button class="wide" data-act="adr">Enregistrer</button>'}<button class="wide line" data-act="out">Se déconnecter</button>`)}
const L={general:'Réglages',nom:'Nom',logo:'Logo',couleur:'Couleur principale',whatsapp:'WhatsApp',copyright:'Copyright',neige:'Effet neige (au prochain chargement)',visible:'Afficher cette section',produits:'Produits',marque:'Marque',categorie:'Catégorie',prix:'Prix (€)',ancien:'Ancien prix (€)',tailles:'Tailles (séparées par des virgules)',description:'Description',image:'Photo / vidéo',image2:'Média au survol',bestseller:'Best-seller',alaffiche:'Coup de cœur',bannieres:'Diapos',badge:'Badge',haut:'Texte du haut',grand:'Grand texte',bas:'Texte du bas',bouton:'Bouton',finOffre:'Fin de l’offre',bandeau:'Messages',video:'Vidéo',videos:'Vidéos',tiktok:'Compte TikTok',sousTikTok:'Sous-titre',collections:'Collections',avis:'Avis',preuve:'Texte de la note',auteur:'Auteur',texte:'Texte',saisons:'Saisons',histoire:'Histoire',titre:'Titre',marques:'Marques',manifeste:'Manifeste',surtitre:'Surtitre',membre:'Club',panier:'Panier et popup',articlesPourCadeau:'Articles pour le cadeau',cadeau:'Cadeau',code:'Code promo',remisePourcent:'Remise (%)',menu:'Rubriques',sous:'Sous-menus',slogan:'Slogan',choisis:'Titre du choix de marque',faq:'Questions',question:'Question',reponse:'Réponse',pages:'Pages',contenu:'Contenu'};
const NEW={produits:P('Nouveau produit','Marque A',0,0),bandeau:'Nouveau message',bannieres:DEF.bannieres[0],videos:DEF.videos[0],collections:C('Nouvelle collection'),saisons:{nom:'Titre',texte:'Texte',image:''},avis:{auteur:'Prénom',texte:'Avis',image:''},marques:C('Nouvelle marque'),menu:{nom:'Nouvelle rubrique',sous:[]},faq:{question:'Question',reponse:'Réponse'},pages:{nom:'Nouvelle page',contenu:''}};
const TABS=[['general','Général','general'],['produits','Produits','produits'],['bannieres','Bannières','bannieres'],['bandeau','Bandeau','bandeau'],['meilleures','Best-sellers','titres.meilleures'],['videos','Vidéos','titres.videos textes.tiktok textes.sousTikTok videos'],['collections','Collections','titres.collections collections'],['sneakers','Sneakers','titres.sneakers'],['affiche','❤️ Coups de cœur','titres.affiche'],['avis','Avis','titres.avis titres.noteAvis textes.preuve avis'],['saisons','Saisons','titres.saisons saisons'],['histoire','Histoire','histoire'],['marques','Marques','titres.marques marques'],['manifeste','Manifeste','manifeste'],['membre','Club','membre'],['newsletter','Newsletter','titres.newsletter'],['popup','Popup et panier','panier'],['menu','Menu','menu textes.slogan textes.choisis'],['faq','FAQ et pages','faq pages']];
let atab='general';
const items=(v,p,name)=>v.map((x,i)=>{const o=typeof x=='object',t=String((o?x.nom||x.question||x.auteur||x.badge||x.texte:x)||name+' '+(i+1)),m=o&&(x.video||x.image||x.media);
return `<details class="it" data-q="${e(t.toLowerCase())}"><summary>${m?`<span class="th">${media(m)}</span>`:''}${e(t)}</summary>${field(x,p+'.'+i,o?'':name,1)}<div><button class="line" data-mv="${p}.${i}" data-d="-1" aria-label="Monter">↑</button><button class="line" data-mv="${p}.${i}" data-d="1" aria-label="Descendre">↓</button><button class="line" data-dup="${p}.${i}">Dupliquer</button><button data-del="${p}.${i}">Supprimer</button></div></details>`}).join('');
function field(v,p,k,flat){
const xl=p.startsWith('extras.')&&{nom:p.includes('commandes')?'Modèle':'Prénom du client',pays:'Pays',date:'Date d’envoi',lien:'Produit lié',url:'Ou un lien (https://…)',texte:'Message'}[k];
if(xl&&k=='lien')return `<label>${xl}<select data-p="${p}"><option value="">— Aucun —</option>${D.produits.map(y=>`<option ${y.nom==v?'selected':''}>${e(y.nom)}</option>`).join('')}</select></label>`;
if(xl&&k=='date')return `<label>${xl}<input type="date" data-p="${p}" value="${e(v)}"></label>`;
const lab=xl?xl:p.startsWith('titres.')?(k=='noteAvis'?'Sous-titre':'Titre de la section'):L[k]||k;
if(Array.isArray(v))return `<h4>${e(lab)} (${v.length})</h4>${items(v,p,lab)}<button class="k" data-new="${p}">+ Ajouter</button>`;
if(typeof v=='object'){const h=Object.entries(v).map(([n,x])=>field(x,p+'.'+n,n)).join('');return flat?h:`<h4>${e(lab)}</h4>${h}`}
if(typeof v=='boolean')return `<label><input type="checkbox" data-p="${p}" ${v?'checked':''}> ${e(lab)}</label>`;
if(/^(image2?|logo|video|media)$/.test(k)){const id=e(key(v)),a=D.adj[key(v)]||{},r=(n,t,max,val,min=0,step=1)=>`<label>${t}<input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-a="${id}" data-n="${n}"></label>`;
return `<label>${e(L[k]||'Photo / vidéo')}</label>${v?`<div class="pv">${media(v)}</div>`:''}<label class="btn k">${v?'Remplacer':'+ Ajouter un fichier'}<input type="file" hidden accept="${k=='logo'?'image/*':'image/*,video/*'}" data-f="${p}"></label>${v?`<button data-clear="${p}">Retirer</button>${k=='logo'?'':r('z','Zoom',3,a.z||1,1,.05)+r('x','Cadrage gauche / droite',100,a.x??50)+r('y','Cadrage haut / bas',100,a.y??50)+`<label><input type="checkbox" data-a="${id}" data-n="f" ${a.f?'checked':''}> Afficher en entier</label>`}`:''}`}
return `<label>${e(lab)}${/^(contenu|texte|reponse|description)$/.test(k)?`<textarea data-p="${p}">${e(v)}</textarea>`:`<input data-p="${p}" value="${e(v)}" ${typeof v=='number'?'type="number" step="any"':`type="${/^(couleur|fondTenue)$/.test(k)?'color':k=='finOffre'?'datetime-local':'text'}"`}>`}</label>`}
const norme=k=>{const l=D.extras[k]||=[];l.forEach((a,i)=>{if(k=='stock'&&!('lien'in a))l[i]={media:a.media,lien:a.texte||'',url:''};if(k=='messages'&&!('pays'in a))l[i]={media:a.media,nom:'',pays:'',texte:a.texte||''};if(k=='commandes'&&!('pays'in a)){const[n,p]=(a.texte||'').split(',');l[i]={media:a.media,nom:(n||'').trim(),pays:(p||'').trim(),date:''}}});return l};
const xtra=k=>`<h4>Photos et vidéos ajoutées à la section</h4><label class="btn">+ Ajouter des fichiers<input type="file" hidden multiple accept="image/*,video/*" data-x="${k}"></label>${items(norme(k),'extras.'+k,'Média')}`;
function admin(){const[k,,paths]=TABS.find(t=>t[0]==atab),home=D.ordre.includes(k);
return `<section class="adm"><h2>Administration</h2><p class="center"><a class="btn k" href="#accueil">Voir le site</a></p><div class="atabs">${TABS.map(t=>`<button data-at="${t[0]}" class="${t[0]==atab?'':'soft'}">${t[1]}</button>`).join('')}</div><div class="box"><p role="status">${e(msg||'✓ Enregistrement automatique')}</p>${k in D.sections?field(D.sections[k],'sections.'+k,'visible'):''}${home?'<button class="line" data-sec="-1">↑ Monter la section</button><button class="line" data-sec="1">↓ Descendre</button>':''}${k=='produits'?'<input id="af" placeholder="Rechercher un produit…">':''}${paths.split(' ').map(p=>{const[o,n]=at(p);return field(o[n],p,n)}).join('')}${home||k=='popup'?xtra(k):''}${k=='general'?'<button class="line" data-act="reset">Réinitialiser le site</button>':''}</div></section>`}
function render(){if(window.DEMARRAGE){if(window.compl)compl();return}const x=$('.atabs')?.scrollLeft||0;if(slide>=D.bannieres.length)slide=0;draw();
const ref=$('#app .soc');if(ref)D.ordre.forEach(k=>{const s=$('#'+k);if(s){ref.before(s);s.insertAdjacentHTML('beforeend',gal(k))}});
const t=$('.atabs');if(t)t.scrollLeft=x;$$('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})})}
function draw(){
const open=$$('details').map(d=>d.open),h=location.hash;
document.documentElement.style.setProperty('--a',D.general.couleur);
const ic=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
$('#head').innerHTML=`<div><button class="ico" data-act="menu" aria-label="Menu">☰</button><button class="lang" data-act="lang">🇫🇷 ⌄</button></div><a href="#accueil">${logo()}</a><div class="r"><button class="ico" data-act="search" aria-label="Rechercher">${ic('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')}</button><a class="ico" href="#compte" aria-label="Compte">${ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>')}</a><button class="ico" data-act="cart" aria-label="Panier">${ic('<path d="M5 8h14v13H5zM9 11V6a3 3 0 016 0v5"/>')}</button><sup>${cart.length||''}</sup></div><nav>${D.menu.map(m=>`<div class="dd"><a href="#c-${slug(m.nom)}">${e(m.nom)}</a><div>${sub(m)}</div></div>`).join('')}<a href="#suivi">Suivre ma commande</a><a href="#faq">FAQ</a></nav>`;
$('#app').innerHTML=page(h.slice(1));
$$('details').forEach((d,i)=>d.open=open[i]);
$('#wa').href='https://wa.me/'+D.general.whatsapp.replace(/\D/g,'');$('#wa').hidden=h=='#admin';
const io=new IntersectionObserver(x=>x.forEach(n=>n.isIntersecting&&n.target.classList.add('in')));$$('.reveal').forEach(n=>io.observe(n));
tick()}
function drawer(mode){
const s=$('#side');s.className=mode=='menu'?'menu on':'on';s.onclick=ev=>ev.target.closest('a')&&s.classList.remove('on');
if(mode=='menu'){const item=(h,i,t)=>`<a class="mi" href="#${h}"><i>${i}</i><b>${e(t)}</b>›</a>`;s.innerHTML=`<p>${e(D.textes.slogan)}</p><input id="q" placeholder="Rechercher une paire…"><div id="res"></div><div class="chips">${D.menu.slice(0,2).map(m=>`<a class="btn k" href="#c-${slug(m.nom)}">${e(m.nom.split(' ')[0])}</a>`).join('')}<a class="btn soft" href="#c-tout">Tout voir</a></div><h4>Boutique</h4>${D.menu.map((m,i)=>item('c-'+slug(m.nom),['','','',''][i]||'',m.nom)).join('')}<hr><h4>Aide</h4>${item('suivi','','Suivre ma commande')}${item('faq','','F.A.Q.')}<hr><br><div class="grid two">${langBtns()}</div>`;return}
if(mode=='search'){s.innerHTML=`<button data-act="close">Fermer</button><input id="q" placeholder="Rechercher un produit"><div id="res"></div>`;return}
s.innerHTML=`<button data-act="close">Fermer</button><h2>Ton panier</h2>${cartHTML()}<a class="btn line" href="#panier">Voir le panier</a>`}
function save(){msg=set('site',D)?'':'Stockage plein : utilisez des images plus légères.'}
const at=p=>{const k=p.split('.'),l=k.pop();return[k.reduce((o,x)=>o[x],D),l]};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].join('.');
document.addEventListener('click',async ev=>{
const t=ev.target.closest('[data-add],[data-rm],[data-tab],[data-move],[data-go],[data-act],[data-del],[data-new],[data-clear]');if(!t)return;const d=t.dataset;
if(d.add){const z=$('#size');if(z&&!z.value){t.textContent='Choisis ta taille';return}cart.push(+d.add);sz.push(z?.value||'');saveCart();render();drawer()}
if(d.rm){cart.splice(+d.rm,1);sz.splice(+d.rm,1);saveCart();render();if($('#side').classList.contains('on'))drawer()}
if(d.tab){tab=d.tab;render();$('#sneakers').classList.add('in')}
if(d.move)t.parentNode.previousElementSibling.scrollBy({left:280*d.move,behavior:'smooth'});
if(d.go){ev.preventDefault();if(location.hash&&location.hash!='#accueil'){location.hash='accueil';render()}$('#'+d.go)?.scrollIntoView()}
if(d.del){if(t.textContent!='Confirmer ?'){t.textContent='Confirmer ?';return}const[o,k]=at(d.del);o.splice(k,1);save();render()}
if(d.new){const[o,k]=at(d.new);o[k].push(structuredClone(NEW[d.new]??'Nouveau'));save();render()}
if(d.clear){const[o,k]=at(d.clear);o[k]='';save();render()}
const a=d.act;if(!a)return;
if(a=='close')$('#side').classList.remove('on');
if(a=='menu'&&$('#side').className=='menu on')$('#side').classList.remove('on');else if(a=='cart'||a=='search'||a=='menu')drawer(a);
if(a=='lang')d.l?setLang(d.l):openLang();
if(a=='copy'){navigator.clipboard?.writeText(D.panier.code);t.textContent='Code copié'}
if(a=='code'){const v=t.previousElementSibling.value.trim().toUpperCase();off=codeActif()&&v==D.panier.code.toUpperCase()?D.panier.remisePourcent:0;cmsg=off?'Code appliqué.':'Code non reconnu.';refresh()}
if(a=='buy'&&cart.length){$('#side').classList.remove('on');location.hash='commande'}
if(a=='confirm'||a=='wacmd'){const c=read();if(!cart.length||Object.values(c).some(v=>!v)){$('#err').textContent='Remplis tous les champs.';return}
if(cadeauOk()&&couleursKdo().length&&!choixKdo()){$('#err').textContent='Choisis la couleur de ton cadeau.';return}
const who=users[me]?me:'invite';users[who]||={nom:'Invité',adr:'',cmd:[]};
const o={num:'CMD'+String(Date.now()).slice(-6),date:new Date().toLocaleDateString('fr'),liste:lines().map(l=>`${l.n} × ${D.produits[l.i]?.nom} ${l.t}`).join(', ')+(cadeauOk()?', '+nomKdo()+' (offert)':''),total:total(),c};
if(a=='wacmd')window.open(waLink(`Commande ${o.num}\n${o.liste}\nTotal : ${eur(o.total)}\n${c.nom}, ${c.tel}\n${c.adr}, ${c.cp} ${c.ville}`),'_blank');
users[who].cmd.unshift(o);if(who==me)Object.assign(users[me],c);set('users',users);last=o.num;cart=[];sz=[];off=0;cmsg='';kdoC='';set('kdoC','');saveCart();location.hash='merci'}
if(a=='track'){const c=Object.values(users).flatMap(u=>u.cmd).find(c=>c.num==$('#num').value.trim().toUpperCase());$('#found').innerHTML=c?`<p><b>${e(c.num)}</b> du ${e(c.date)} : ${e(c.liste)}</p>${steps()}`:'Commande introuvable sur cet appareil.'}
if(a=='send'){const m=$('#mes').value.trim(),er=$('#err');if(!m)er.textContent='Écris ton message.';else if(!D.general.whatsapp)er.textContent='Envoi pas encore disponible.';else window.open(waLink(`${$('#nom2').value} (${$('#mail').value}) : ${m}`),'_blank')}
if(a=='up'||a=='in'){const m=$('#mail').value.trim().toLowerCase(),pw=$('#mdp').value,nom=$('#nom').value.trim();
if(!m.includes('@')||pw.length<6)msg='Entrez un email et un mot de passe d’au moins 6 caractères.';
else{const h=await hash(pw);
if(a=='up'){if(users[m])msg='Ce compte existe déjà.';else{users[m]={nom:nom||m,h,adr:'',cmd:[]};me=m;msg=''}}
else if(users[m]?.h==h){me=m;msg=''}else msg='Email ou mot de passe incorrect.'}
set('users',users);set('me',me);render()}
if(a=='out'){me=null;set('me',me);render()}
if(a=='adr'){Object.assign(users[me],read());users[me].nom||=me;set('users',users);t.textContent='Enregistré ✓'}
if(a=='news')t.textContent='Merci (démo)';
if(a=='reset'){if(t.textContent!='Confirmer ?'){t.textContent='Confirmer ?';return}D=structuredClone(DEF);tx('readwrite',s=>s.clear()).catch(()=>{});save();render()}
if(a=='nopop')$('#pop').hidden=true});
document.addEventListener('change',async ev=>{const t=ev.target,d=t.dataset;if(t.id=='tri'){sort=t.value;render();return}
if(d.x||d.f){const files=[...t.files];if(!files.length)return;msg='';let err='';for(const f of files){const id=await store(f);err=err||msg;if(!id)continue;if(d.x)(D.extras[d.x]||=[]).push({media:id,texte:''});else{const[o,k]=at(d.f);o[k]=id}}save();msg=msg||err;render();return}
if(!d.p)return;const[o,k]=at(d.p);o[k]=t.type=='checkbox'?t.checked:t.type=='number'?+t.value:t.value;save()});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-at],[data-mv],[data-dup],[data-sec]');if(!t)return;const d=t.dataset;let note='';
if(d.at){atab=d.at;$$('details').forEach(x=>x.open=false)}
if(d.mv){const[o,k]=at(d.mv),i=+k,j=i+ +d.d;if(o[j]===undefined)return;[o[i],o[j]]=[o[j],o[i]]}
if(d.dup){const[o,k]=at(d.dup);o.splice(+k+1,0,structuredClone(o[k]))}
if(d.sec){const a=D.ordre,i=a.indexOf(atab),j=i+ +d.sec;if(!a[j])return;[a[i],a[j]]=[a[j],a[i]];note=`Section en position ${j+1} sur ${a.length}`}
save();msg=msg||note;render()});
document.addEventListener('input',ev=>{const t=ev.target,k=t.dataset.a;if(t.id=='af')$$('.it').forEach(n=>n.hidden=!n.dataset.q.includes(t.value.toLowerCase()));if(!k)return;(D.adj[k]||={})[t.dataset.n]=t.type=='checkbox'?t.checked:+t.value;$$('[data-m]').forEach(n=>n.dataset.m==k&&(n.style.cssText=st(k)));save()});
document.addEventListener('input',ev=>{if(ev.target.id!='q')return;const q=ev.target.value.toLowerCase();$('#res').innerHTML=D.produits.filter(p=>p.nom.toLowerCase().includes(q)).map(card).join('')});
const refresh=()=>{saveCart();const open=$('#side').className=='on';render();if(open)drawer()};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-line],[data-size],[data-auth],[data-ctab]');if(!t)return;const d=t.dataset;
if(d.line){const[i,v]=d.line.split('|');if(d.d=='1'){cart.push(+i);sz.push(v)}else for(let k=cart.length-1;k>=0;k--)if(cart[k]==+i&&(sz[k]||'')==v){cart.splice(k,1);sz.splice(k,1);if(d.d=='-1')break}refresh()}
if(d.size){$('#size').value=d.size;$$('[data-size]').forEach(b=>b.classList.toggle('line',b!=t))}
if(d.auth){auth=d.auth;msg='';render()}
if(d.ctab){ctab=d.ctab;render()}});
function tick(){$$('[data-end]').forEach(n=>{const s=Math.max(0,(new Date(n.dataset.end)-Date.now())/1000|0);if(!s){n.innerHTML='';return}
const v=[[s/86400|0,'j'],[s/3600%24|0,'h'],[s/60%60|0,'min'],[s%60,'sec']];
if(n.querySelectorAll('.ch').length!=4)n.innerHTML=v.map(x=>`<b class="ch"><i></i><small>${x[1]}</small></b>`).join('');
n.querySelectorAll('.ch>i').forEach((i,k)=>{const t=String(v[k][0]).padStart(2,'0'),avant=i.dataset.v;if(avant===t)return;i.dataset.v=t;
const neuf=document.createElement('span'),vieux=document.createElement('span');neuf.textContent=t;
if(!avant||matchMedia('(prefers-reduced-motion:reduce)').matches){i.replaceChildren(neuf);return}
vieux.textContent=avant;vieux.className='sort';i.replaceChildren(neuf,vieux);
const o={duration:420,easing:'cubic-bezier(.22,.9,.3,1)',fill:'forwards'};
neuf.animate([{transform:'translateY(-100%)'},{transform:'none'}],o);
vieux.animate([{transform:'none'},{transform:'translateY(100%)'}],o)})})}
setInterval(tick,1000);
setInterval(()=>{const s=$$('.slide');if(!s.length||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;s[slide%s.length].classList.remove('on');slide=(slide+1)%s.length;s[slide].classList.add('on')},6000);
addEventListener('hashchange',()=>{$('#side').classList.remove('on');render();scrollTo(0,0)});
$('#load').innerHTML=D.general.logo&&!src(D.general.logo)?'':logo();render();restore().then(()=>{if(Object.keys(URLS).length)render();$('#load').innerHTML=logo()});
if(D.general.neige)for(let i=0;i<12;i++){const r=(a,b)=>(a+Math.random()*(b-a)).toFixed(2);document.body.insertAdjacentHTML('beforeend',`<span class="snow" style="left:${r(0,96)}%;font-size:${r(8,13)}px;animation-duration:${r(6,15)}s;animation-delay:-${r(0,15)}s;--dx:${r(-80,80)}px">❄\uFE0E</span>`)}
if(D.general.neige)document.body.insertAdjacentHTML('beforeend','<span class="snow" style="left:70%;font-size:48px;animation-duration:16s;animation-delay:-4s;--dx:-40px">❄\uFE0E</span>');
