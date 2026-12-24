
/* ===== Pied de page ===== */
DEF.pied={couleur:'#000000',description:'Lifestyle, sneakers & streetwear.',adresse:'',email:'',telephone:'',horaires:'',
colonnes:[{nom:'Boutique',liens:'Tout voir | #c-tout\nChaussures | #c-chaussures\nDoudounes & Vestes | #c-doudounes-vestes\nVêtements | #c-vetements'},
{nom:'Aide',liens:'Suivre ma commande | #suivi\nFAQ | #faq\nNous contacter | #contact\nLivraison | #p-livraison'},
{nom:'À propos',liens:'Mentions légales | #p-mentions-legales\nCGV | #p-cgv\nConfidentialité | #p-confidentialite\nRemboursement | #p-remboursement'}],
reseaux:{instagram:'https://instagram.com/',tiktok:'https://tiktok.com/',snapchat:'https://snapchat.com/',facebook:'',youtube:'',x:''}};
D.pied||=structuredClone(DEF.pied);
NEW['pied.colonnes']={nom:'Nouvelle colonne',liens:'Accueil | #accueil'};
Object.assign(L,{pied:'Pied de page',colonnes:'Colonnes de liens',reseaux:'Réseaux sociaux (colle ton lien, vide = masqué)',adresse:'Adresse',email:'Email',telephone:'Téléphone',horaires:'Horaires',instagram:'Instagram',snapchat:'Snapchat',facebook:'Facebook',youtube:'YouTube',x:'X (Twitter)'});
TABS.splice(1,0,['pied','Pied de page','pied']);
const field2=field;
field=function(v,p,k,flat){return k=='liens'?`<label>Liens (un par ligne : Texte | adresse)<textarea rows="5" data-p="${p}">${e(v)}</textarea></label>`:field2(v,p,k,flat)};
const RS={instagram:'instagram',tiktok:'tiktok',snapchat:'snapchat',facebook:'facebook-f',youtube:'youtube',x:'x-twitter'};
const url=u=>{u=u.trim();return /^(#|https?:|mailto:|tel:)/i.test(u)?u:'https://'+u};
const lien=(t,u,c='',h)=>`<a class="${c}" href="${e(url(u))}" ${url(u)[0]=='#'?'':'target="_blank" rel="noopener"'} aria-label="${e(t)}">${h||e(t)}</a>`;
const ico=n=>`<i class="fa-brands fa-${n}"></i>`;
function pied(){
let f=$('#pied');if(!f){f=document.createElement('footer');f.id='pied';$('#app').after(f)}
f.hidden=location.hash=='#admin';
const q=D.pied;f.style.background=q.couleur;
const soc=Object.keys(RS).filter(k=>q.reseaux[k]?.trim()).map(k=>lien(k,q.reseaux[k],'s-'+k,ico(RS[k])));
if(D.general.whatsapp)soc.push(lien('WhatsApp',waLink('Bonjour'),'s-whatsapp',ico('whatsapp')));
const info=[['location-dot',q.adresse],['envelope',q.email,'mailto:'],['phone',q.telephone,'tel:'],['clock',q.horaires]].filter(x=>x[1]).map(([i,v,pre])=>{const h=`<i class="fa-solid fa-${i}"></i> ${e(v)}`;return pre?`<a href="${pre}${e(v)}">${h}</a>`:`<p>${h}</p>`}).join('');
f.innerHTML=`<div class="pg"><div><a href="#accueil">${logo()}</a><p>${e(q.description)}</p>${info}</div>${q.colonnes.map(c=>`<div><h4>${e(c.nom)}</h4>${c.liens.split('\n').map(l=>{const[t,u]=l.split('|').map(v=>v.trim());return t&&u?lien(t,u):''}).join('')}</div>`).join('')}</div><div class="rs">${soc.join('')}</div><div class="bas">${e(D.general.copyright)}<a href="#admin">Administration</a></div>`}
const draw2=draw;
draw=function(){draw2();saisons();pied()};
/* ===== Saisons en grandes affiches ===== */
function saisons(){const s=$('#saisons');if(s)s.innerHTML=title('saisons')+`<div class="sai">${D.saisons.map(x=>`<a href="#c-${slug(D.menu[1]?.nom)}">${x.image?media(x.image,x.nom):''}<span><h3>${e(x.nom)}</h3><p>${e(x.texte)}</p><b>Voir la collection</b></span></a>`).join('')}</div>`}
/* ===== Section « Nos sneakers » supprimée ===== */
for(const o of[D,DEF]){o.sections.sneakers=false;o.ordre=o.ordre.filter(k=>k!='sneakers')}
TABS.splice(TABS.findIndex(t=>t[0]=='sneakers'),1);
$('#wa').innerHTML=ico('whatsapp');
/* ===== Slide des photos clients sur la fiche produit ===== */
const prod0=product;
product=function(i){
const h=prod0(i),x=D.produits[i];if(!x)return h;
const l=[...new Set([...(D.avisProduits||[]).filter(a=>a.produit==x.nom).map(a=>a.image),...D.avis.map(a=>a.image),...(D.extras.avis||[]).map(a=>a.media)].filter(Boolean))];
if(!l.length)return h;
const r=avisDe(x.nom).length?h:h.replace(/<p class="center"><small>[^<]*<\/small><\/p>/,'');
return r.replace(/<section id="avis-produit"><h2>.*?<\/h2>/,m=>m+`<div class="ph"><div class="phs">${l.map(v=>`<div class="pic">${media(v)}</div>`).join('')}</div><div class="phn"><button data-ph="-1" aria-label="Précédent">←</button><button data-ph="1" aria-label="Suivant">→</button></div></div>`)};
let pause=0;
function glisse(d){const s=$('.phs');if(!s)return;const w=s.firstElementChild.offsetWidth+12,max=s.scrollWidth-s.clientWidth;
s.scrollTo({left:d>0&&s.scrollLeft>=max-4?0:d<0&&s.scrollLeft<=4?max:s.scrollLeft+d*w,behavior:'smooth'})}
setInterval(()=>{if(Date.now()>pause&&!$('#zoom')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)glisse(1)},3500);
['pointerdown','touchstart','wheel'].forEach(n=>document.addEventListener(n,ev=>{if(ev.target.closest?.('.ph'))pause=Date.now()+8000},{passive:true}));
document.addEventListener('click',ev=>{
const b=ev.target.closest('[data-ph]');if(b)glisse(+b.dataset.ph);
const m=ev.target.closest('.phs .pic')?.querySelector('img,video');if(!m)return;
const z=document.createElement('div'),c=m.cloneNode(),f=document.createElement('button');z.id='zoom';c.removeAttribute('style');c.removeAttribute('data-m');c.controls=true;f.textContent='✕';f.setAttribute('aria-label','Fermer');z.append(c,f);document.body.append(z)});
/* ===== Barre article offert ===== */
DEF.panier.montantCadeau=150;D.panier.montantCadeau??=150;
L.montantCadeau='Montant en € pour l’article offert (0 = compter les articles)';
TRAD['Plus que {n} pour : {x}']=['{n} to go for: {x}','Faltan {n} para: {x}','Noch {n} für: {x}','Mancano {n} per: {x}','Nog {n} voor: {x}','Faltam {n} para: {x}','بقي {n} للحصول على: {x}'];
TRAD['Cet article débloque : {x}']=['This item unlocks: {x}','Este artículo desbloquea: {x}','Dieser Artikel schaltet frei: {x}','Questo articolo sblocca: {x}','Dit artikel ontgrendelt: {x}','Este artigo desbloqueia: {x}','هذه القطعة تمنحك: {x}'];
let kdoAvant=0,vu='';
function etatCadeau(){const g=D.panier,euro=+g.montantCadeau>0,but=euro?+g.montantCadeau:+g.articlesPourCadeau;if(!g.cadeau||!(but>0))return null;const v=euro?sum():cart.length;return{euro,but,v,p:Math.min(100,v/but*100)}}
function barre(prix){const c=etatCadeau();if(!c)return '';const plus=prix==null?0:c.euro?prix:1,reste=c.but-c.v,x=e(trad(D.panier.cadeau));
const t=reste<=0?tf('{x} débloqué',{x}):plus&&plus>=reste?tf('Cet article débloque : {x}',{x}):c.euro?tf('Plus que {n} pour : {x}',{n:eur(reste),x}):tf('Plus que {n} article(s) pour : {x}',{n:reste,x});
return `<div class="kdo${reste<=0?' ok':''}"><b>${t}</b><div class="jauge"><i class="sim" style="width:${Math.min(100,(c.v+plus)/c.but*100)}%"></i><i class="plein" style="--de:${kdoAvant}%;width:${c.p}%"></i><span></span></div></div>`}
const panier0=cartHTML;
cartHTML=function(){const h=panier0();return cart.length?h.replace(/^<p>.*?<\/progress>/,()=>barre()):h};
const prod1=product;
product=function(i){const x=D.produits[i],h=prod1(i);return x?h.replace(/<div class="lot">[^<]*<\/div>/,'').replace('<button class="cta" data-add',m=>barre(x.prix)+m):h};
const draw3=draw;
draw=function(){draw3();const f=$('.fiche');if(f&&location.hash!=vu)f.classList.add('neuf');vu=location.hash};
/* Photo qui s’envole vers le panier */
document.addEventListener('click',ev=>{
if(!ev.target.closest('[data-add],[data-line]'))return;kdoAvant=etatCadeau()?.p||0;
const b=ev.target.closest('[data-add]'),img=$('.gal2 img'),cible=$('#head [data-act=cart]');
if(!b||!img||!cible||($('#size')&&!$('#size').value)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const a=b.getBoundingClientRect(),z=cible.getBoundingClientRect(),c=img.cloneNode(),g=a.left+a.width/2-35;
c.removeAttribute('data-m');c.style.cssText=`position:fixed;z-index:70;width:70px;height:70px;object-fit:cover;border-radius:50%;pointer-events:none;left:${g}px;top:${a.top}px`;document.body.append(c);
c.animate([{transform:'none'},{transform:`translate(${z.left-g-20}px,${z.top-a.top-20}px) scale(.25) rotate(300deg)`,opacity:.4}],{duration:850,easing:'cubic-bezier(.5,-.3,.7,1)'}).onfinish=()=>c.remove()},true);
render();
