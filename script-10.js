
/* Plusieurs photos par produit */
const fieldP=field;
field=function(v,p,k,flat){
if(k!='photos')return fieldP(v,p,k,flat);
return `<h4>Autres photos (${v.length})</h4><div class="vig">${v.map((u,i)=>`<div>${media(u)}<button class="line" data-del="${p}.${i}">Retirer</button></div>`).join('')}</div><label class="btn k">+ Ajouter plusieurs photos<input type="file" hidden multiple accept="image/*,video/*" data-mf="${p}"></label>`};
NEW.produits.photos=[];
document.addEventListener('change',async ev=>{const t=ev.target,p=t.dataset.mf;if(!p)return;const[o,k]=at(p);msg='';for(const f of [...t.files]){const id=await store(f);if(id)o[k].push(id)}save();render()});
/* Admin rangé en 3 familles */
const GR={'Boutique':['produits','avisProduits','marques','collections','menu','panier','cadeau'],
'Accueil':['plan','bannieres','bandeau','meilleures','videos','affiche','avis','saisons','histoire','manifeste','membre','newsletter'],
'Réglages':['general','infos','textes','faq','pages','pied']};
TABS.push(['plan','Plan de l’accueil','']);
atab='plan';
function navAdm(){
const connus=Object.values(GR).flat(),g=Object.keys(GR).find(n=>GR[n].includes(atab))||'Réglages';
const cles=[...GR[g],...(g=='Réglages'?TABS.map(t=>t[0]).filter(k=>!connus.includes(k)):[])];
return `<div class="agr">${Object.keys(GR).map(n=>`<button data-at="${GR[n][0]}" class="${n==g?'':'soft'}">${n}</button>`).join('')}</div><div class="atabs">${cles.map(c=>TABS.find(t=>t[0]==c)).filter(Boolean).map(t=>`<button data-at="${t[0]}" class="${t[0]==atab?'':'soft'}">${t[1]}</button>`).join('')}</div>`}
const adminP=admin;
admin=function(){
D.produits.forEach(x=>x.photos??=[]);
if(atab!='plan')return adminP().replace(/<div class="atabs">[\s\S]*?<\/div>/,()=>navAdm());
return `<section class="adm"><h2>Administration</h2><p class="center"><a class="btn k" href="#accueil">Voir le site</a></p>${navAdm()}<div class="box"><p>Coche pour afficher, utilise les flèches pour changer l’ordre, puis touche « Modifier ».</p>${D.ordre.map((k,i)=>{const t=TABS.find(t=>t[0]==k),n=t?t[1]:k;return `<div class="ligne"><label><input type="checkbox" data-p="sections.${k}" ${D.sections[k]?'checked':''}> ${n}</label><button class="line" data-mv="ordre.${i}" data-d="-1" aria-label="Monter">↑</button><button class="line" data-mv="ordre.${i}" data-d="1" aria-label="Descendre">↓</button>${t?`<button data-at="${k}">Modifier</button>`:''}</div>`}).join('')}</div></section>`};
/* Avis clients de l’accueil sur la page produit */
const prodP=product;
product=function(i){
const h=prodP(i);if(!D.produits[i]||!D.sections.avis)return h;
const avisAccueil=`<section id="avis" class="reveal center">${title('avis')}<p class="center"><span class="st">★★★★★</span> <b>${e(D.textes.preuve)}</b><br>${e(D.titres.noteAvis??'')}</p><div class="row">${photosAvis().map(a=>`<div class="card rev">${pic(a.image,'Photo client')}<div></div></div>`).join('')}</div></section>`;return h.replace('<section class="reco',()=>avisAccueil+'<section class="reco')};
/* Bouton zoom */
const drawP=draw;
draw=function(){drawP();$$('.marq .pic').forEach(p=>p.insertAdjacentHTML('beforeend','<button class="loupe" aria-label="Agrandir la photo ou la vidéo">⤢</button>'))};
render();
