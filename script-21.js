
/* ===== Crée ta tenue : accueil, fiche produit, menu et page dédiée ===== */
(()=>{
const SLOTS=[
{k:'tete',nom:'Casquette',choix:'Choisis une casquette',ic:'<path d="M9 31c0-10 7-18 16-18s16 8 16 18"/><path d="M5 31h40c0 4-3 6-8 6H9c-3 0-4-3-4-6z"/><path d="M25 13V9"/>'},
{k:'haut',nom:'Haut',choix:'Choisis un haut',ic:'<path d="M18 8 6 15l5 10 5-2v20h18V23l5 2 5-10-12-7c-1 4-4 6-7 6s-6-2-7-6z"/>'},
{k:'bas',nom:'Bas',choix:'Choisis un bas',ic:'<path d="M15 7h20l4 37h-9l-5-25-5 25h-9z"/><path d="M15 13h20"/>'},
{k:'pieds',nom:'Chaussures',choix:'Choisis une paire',ic:'<path d="M5 34V18l9-3c2 6 6 8 11 8l6 5 10 3c3 1 5 3 5 6v3H5z"/><path d="M5 40v3h40v-3M24 23l-3 4M29 26l-3 4"/>'},
{k:'sacoche',nom:'Sacoche',choix:'Choisis une sacoche',ic:'<path d="M10 20h30v20H10zM16 20c0-18 18-18 18 0M10 28h30"/>'},
{k:'ceinture',nom:'Ceinture',choix:'Choisis une ceinture',ic:'<path d="M4 20h42v10H4zM18 17h14v16H18z"/>'},
{k:'montre',nom:'Montre',choix:'Choisis une montre',ic:'<path d="M16 16h18v18H16zM19 16l2-11h8l2 11M19 34l2 11h8l2-11M25 20v6h4"/>'},
{k:'lunettes',nom:'Lunettes',choix:'Choisis des lunettes',ic:'<path d="M5 22h16v5a8 8 0 0 1-16 0zM29 22h16v5a8 8 0 0 1-16 0zM21 24h8"/>'},
{k:'bijou',nom:'Bijou',choix:'Choisis un bijou',ic:'<path d="M10 8c0 36 30 36 30 0M25 35l5 6-5 6-5-6z"/>'},
{k:'plus',nom:'Accessoire',choix:'Choisis un accessoire',ic:'<path d="M20 6h15v20L24 38c-4 4-10 4-13 0s-2-9 2-12l7-6z"/><path d="M20 13h15"/>'}];
const QUATRE=SLOTS.slice(0,4);
const net=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const MOTS=[['tete',/casquette|bonnet|\bbob\b|chapeau|\bcap\b/],['plus',/chaussette|lacet|\bgants?\b|echarpe/],['sacoche',/sacoche|\bsacs?\b|banane/],['ceinture',/ceinture/],['montre',/montre/],['lunettes',/lunette/],['bijou',/collier|bracelet|bague/],['bas',/pantalon|\bjeans?\b|jogging|cargo|\bshort\b|legging|\bjupe\b/],['haut',/doudoune|veste|sweat|t-?shirt|hoodie|\bpull|\bpolo\b|chemise|manteau|blouson|maillot|parka|gilet/],['pieds',/sneaker|chaussure|basket|runner|\bboots?\b|botte|sandale|claquette|mocassin/]];
const mots=s=>MOTS.find(m=>m[1].test(net(s)))?.[0];
/* Place d’un produit : le choix fait dans l’admin, sinon d’après sa catégorie et son nom */
const place=p=>p.tenue?(p.tenue=='non'?'':p.tenue):/^chaussures?$/.test(net(p.categorie))?'pieds':mots(p.nom)||mots(p.categorie)||'';
const tailles=p=>String(p.tailles||'').split(',').map(v=>v.trim()).filter(Boolean);
const epuise=p=>stockDe(p)===0;
const dispo=k=>D.produits.map((p,i)=>({p,i})).filter(x=>place(x.p)==k);
const libres=k=>dispo(k).filter(x=>!epuise(x.p));
let T=get('tenue',{})||{};
const noter=()=>set('tenue',T);
const trouve=r=>{if(!r)return null;const i=D.produits[r.i]?.nom==r.n?r.i:D.produits.findIndex(p=>p.nom==r.n),p=D.produits[i];return p&&!epuise(p)?{p,i,t:tailles(p).length==1?tailles(p)[0]:tailles(p).includes(r.t)?r.t:''}:null};
const fiche=(x,t)=>({n:x.p.nom,i:x.i,t:t||''});
const tr=(s,o)=>e(tf(s,o));
const photo=(p,c='')=>`<span class="img ${c}">${p.image?media(p.image,p.nom):`<span class="sans">${e(p.nom)}</span>`}</span>`;
const svg=d=>`<svg viewBox="0 0 50 50" aria-hidden="true">${d}</svg>`;

const CSS=`:host{display:block;container-type:inline-size;max-width:980px;margin:0 auto;text-align:left;color:#FFFFFF;font:14px/1.45 Archivo,Helvetica,Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
button,select{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}button{border:0;background:none}
:focus-visible{outline:3px solid var(--a);outline-offset:2px}
h2{font:italic 900 25px/1.15 Archivo,Helvetica,sans-serif;text-transform:uppercase;margin-bottom:6px}
h2 em{font-family:'Permanent Marker',cursive;font-style:normal;font-weight:400;color:var(--a)}
.intro{color:#C9B3B3;margin-bottom:16px}
.act{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
.hasard{display:flex;align-items:center;gap:8px;min-height:46px;padding:0 20px;border-radius:30px;background:var(--grad,var(--a));color:#FFFFFF;font-weight:800}
.hasard:active{scale:.96}.hasard i{font-style:normal;font-size:18px}
.vider{min-height:44px;padding:0 6px;color:#C9B3B3;text-decoration:underline;text-underline-offset:3px}
.plat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:172px 92px 172px;grid-template-areas:"tete haut" "bas haut" "bas pieds";gap:10px}
.case{position:relative;min-width:0;min-height:0;border-radius:22px;overflow:hidden}
.tete{grid-area:tete}.haut{grid-area:haut}.bas{grid-area:bas}.pieds{grid-area:pieds}
.rien{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;width:100%;background:#1B1515;border:1.5px dashed #322A2A;transition:border-color .2s,background .2s}
.rien:hover{border-color:var(--a);background:#161010}
svg{width:52px;height:52px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.rien small{font-weight:700;color:#C9B3B3}
.rien b,.sans{font-style:italic;font-weight:900;text-transform:uppercase;text-align:center}
.rien i,.acc>i{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--grad,var(--a));color:#FFFFFF;font-style:normal;font-size:22px;line-height:1}
.plein{background:#161010;border:2px solid #322A2A}
.plein>.voir{display:flex;flex-direction:column;width:100%;height:100%;text-align:left}
.img{display:grid;place-items:center;overflow:hidden;background:#1B1515;min-height:0}
.img img,.img video{width:100%;height:100%;object-fit:contain!important;transform:none!important;display:block}
.sans{padding:8px;font-size:13px}
.voir>.img{flex:1;width:100%}
.et{display:block;width:100%;padding:7px 11px 9px}
.et span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:700;font-size:12px}
.et b{color:var(--a);font-size:14px}
.x{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;background:#0E0B0B;color:#FFFFFF;font-size:19px;line-height:1}
.pose{animation:pose .5s cubic-bezier(.2,1.5,.4,1) both}@keyframes pose{from{opacity:0;scale:.82;rotate:-5deg}}
.ligne-acc{position:relative;margin-top:10px}
.acc{display:flex;align-items:center;gap:12px;width:100%;padding:9px 12px 9px 9px;border:1.5px dashed #322A2A;border-radius:20px;text-align:left}
.acc.pris{border:2px solid #322A2A;padding-right:52px}
.acc .img{flex:none;width:52px;height:52px;border-radius:13px}.acc .img .sans{font-size:0}.acc .img .sans:before{content:'';font-size:24px}
.acc>span:not(.img){flex:1;min-width:0}.acc b{display:block;font-size:13px}.acc small{color:#C9B3B3}
.ligne-acc .x{top:19px;right:12px}
.recap{margin-top:14px;padding:20px 18px;border-radius:24px;background:linear-gradient(150deg,#1C1515,#000);color:#FFFFFF}
.tot{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}
.tot b{display:block;font-style:italic;font-weight:900;font-size:21px;line-height:1.1;text-transform:uppercase}
.tot small{color:#C9B3B3}.tot strong{font-size:29px;font-weight:900;line-height:1;white-space:nowrap}
.code{margin-top:6px;text-align:right;font-size:12px;font-weight:700;color:#FF8A8A}
.pts{display:flex;gap:5px;margin:14px 0}.pts i{flex:1;height:5px;border-radius:5px;background:#ffffff26;transition:background .3s}.pts i.on{background:var(--grad,var(--a))}
.tl{display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #ffffff1c}
.tl>span{flex:1;min-width:0}.tl b,.tl small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tl small{color:#C9B3B3;font-size:12px}
.tl select{flex:none;width:118px;min-height:44px;padding:0 10px;border:2px solid transparent;border-radius:12px;background:#161010;color:#FFFFFF;font-weight:700}
.tl.ko select{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 45%,transparent)}
.cad{margin:8px 0 4px;font-size:12.5px;font-weight:700}
.jauge{display:block;height:7px;margin-top:7px;border-radius:7px;background:#ffffff26;overflow:hidden}.jauge i{display:block;height:100%;background:var(--grad,var(--a));border-radius:7px}
.cad.ok .jauge i{background:#FF8A8A}
.cta{width:100%;min-height:54px;margin-top:14px;padding:0 14px;border-radius:30px;background:var(--grad,var(--a));color:#FFFFFF;font-weight:900;text-transform:uppercase}
.cta:active{scale:.98}.cta:disabled{background:#ffffff1f;color:#C9B3B3;cursor:default;scale:1}
.msg{margin-top:8px;text-align:center;font-weight:700;color:#FF8A8A}.msg:empty{display:none}
.idees{margin-top:36px}.idees h3{font:italic 900 22px/1.2 Archivo,Helvetica,sans-serif;text-transform:uppercase;margin-bottom:12px}
.liste-i{display:grid;gap:12px}
.idee{padding:14px;border:2px solid #322A2A;border-radius:22px;background:#161010}
.idee>div{display:flex;justify-content:space-between;gap:8px;font-weight:900;font-size:16px}
.minis{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px!important;margin:10px 0}
.minis .img{aspect-ratio:1;border-radius:12px}.minis .sans{font-size:9px;padding:3px;overflow-wrap:anywhere}
.idee button{width:100%;min-height:46px;border-radius:30px;background:var(--grad,var(--a));color:#FFFFFF;font-weight:800}
dialog{width:100%;max-width:560px;max-height:82vh;margin:auto auto 0;padding:0;border:0;border-radius:26px 26px 0 0;background:#161010;color:#FFFFFF;overscroll-behavior:contain}
dialog::backdrop{background:#000a}
dialog[open]{animation:monte .35s cubic-bezier(.2,.9,.3,1)}@keyframes monte{from{translate:0 60%;opacity:0}}
.f-t{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 16px 12px;background:#161010}
.f-t b{font-style:italic;font-weight:900;font-size:19px;text-transform:uppercase}
.f-t button{flex:none;width:44px;height:44px;border-radius:50%;background:#1B1515;font-size:22px}
.choix{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0 14px 16px}
.choix button{display:flex;flex-direction:column;gap:3px;padding:8px;border:2px solid #322A2A;border-radius:18px;text-align:left}
.choix button.on{border-color:var(--a)}.choix button:disabled{opacity:.45;cursor:default}
.choix .img{width:100%;aspect-ratio:1;border-radius:12px;margin-bottom:4px}
.choix small{font-weight:700;line-height:1.3}.choix b{color:var(--a)}
.neant{padding:8px 18px 30px;text-align:center}
.oter{display:block;width:calc(100% - 28px);margin:0 14px 18px;min-height:46px;border:2px solid #322A2A;border-radius:30px;font-weight:800}
@container (min-width:700px){
.grille{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;align-items:start}
.plat{grid-template-rows:220px 120px 220px}.recap{margin-top:0}
.liste-i{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:700px){dialog{margin:auto;border-radius:26px}.choix{grid-template-columns:repeat(3,minmax(0,1fr))}}
:host{color:var(--tt)}:host([data-produit]){margin:0 8px!important;padding:26px 14px!important;border-radius:32px;background:linear-gradient(160deg,var(--t),#000)}.hasard{background:var(--grad,var(--a));color:#FFFFFF}.recap{border:1px solid #ffffff33}
.carte,.idee{color:#FFFFFF}.intro,.vider{color:var(--tt)}h2 em{color:inherit!important}
.carte{padding:12px;border-radius:30px;background:linear-gradient(165deg,#1C1515,#120404);box-shadow:0 18px 45px #0006}
.carte h4{margin:16px 6px 10px;font:italic 900 17px Archivo,sans-serif;text-transform:uppercase}
.sc{position:relative;margin-bottom:10px;border-radius:22px;background:#161010;border:2px solid transparent;box-shadow:0 5px 14px #0000000f;overflow:hidden;transition:translate .25s,border-color .25s}
.sc:hover{translate:0 -3px}.sc:active{scale:.97}.sc.ok{border-color:var(--a)}
.sc>button:first-child{display:flex;align-items:center;gap:13px;width:100%;padding:12px;text-align:left}
.sc .img{flex:none;width:62px;height:62px;border-radius:17px}.sc .img svg{width:36px;height:36px}.sc .sans{font-size:0}
.sc:not(.ok) svg{animation:bouge 3s var(--d) infinite}
.tx{flex:1;min-width:0}.tx b{display:block;text-transform:uppercase;font-weight:900}.tx small{color:#C9B3B3}
.sc.ok .tx{padding-right:30px}
.sc i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--grad,var(--a));color:#FFFFFF;font:400 24px/1 Arial;animation:onde 2s var(--d) infinite}
.sc .x{top:25px}
.sc:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,#0000 40%,color-mix(in srgb,var(--a) 16%,#0000),#0000 60%);translate:-100%;animation:eclat 5s var(--d) infinite}
.entre .sc{animation:entre .6s var(--d) cubic-bezier(.2,1.3,.4,1) backwards}
@keyframes entre{from{opacity:0;translate:-50px;scale:.9}}
@keyframes bouge{8%{rotate:-12deg}16%{rotate:10deg}24%{rotate:0deg}}
@keyframes onde{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--a) 70%,#0000)}70%,100%{box-shadow:0 0 0 12px #0000}}
@keyframes eclat{30%,100%{translate:100%}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

class Tenue extends HTMLElement{
connectedCallback(){
 if(!this.shadowRoot){this.attachShadow({mode:'open'});this.brancher()}
 this.force={};this.neuf=new Set();
 const x=D.produits[this.dataset.produit];
 if(x){const k=place(x);if(k&&!epuise(x))this.force[k]={n:x.nom,i:+this.dataset.produit,t:''};
  /* la pointure déjà choisie sur la fiche est reprise ici */
  this.fiche=this.getRootNode();this.suivi=ev=>{const f=this.force[k];if(f&&ev.target.tagName=='SELECT'){f.t=ev.target.value;this.dessiner()}};this.fiche.addEventListener('change',this.suivi)}
 this.dessiner()}
disconnectedCallback(){this.fiche?.removeEventListener('change',this.suivi)}
choisies(){const o={};SLOTS.forEach(s=>{const r=trouve(this.force[s.k]||T[s.k]);if(r)o[s.k]=r});return o}
poser(k,r){delete this.force[k];if(r)T[k]=r;else delete T[k];noter()}
brancher(){const R=this.shadowRoot;
 R.addEventListener('change',ev=>{const s=ev.target.closest('select[data-k]');if(!s)return;const k=s.dataset.k,c=this.choisies()[k];if(!c)return;
  const v=s.value;if(this.force[k])this.force[k].t=v;else{T[k]=fiche(c,v);noter()}this.dessiner();R.querySelector(`select[data-k="${k}"]`)?.focus({preventScroll:true})});
 R.addEventListener('click',ev=>{const d=R.querySelector('dialog');if(ev.target==d)return d.close();
  const b=ev.target.closest('[data-a]');if(!b)return;const{a,k}=b.dataset;
  if(a=='ouvrir')return this.ouvrir(k);
  if(a=='fermer')return d.close();
  if(a=='choisir'){const x={p:D.produits[b.dataset.i],i:+b.dataset.i},avant=this.choisies()[k];this.poser(k,fiche(x,avant?.t));return this.maj([k])}
  if(a=='oter'){this.poser(k);return this.maj([])}
  if(a=='vider'){T={};this.force={};noter();return this.maj([])}
  if(a=='hasard'){const faits=[];QUATRE.forEach(s=>{if(this.force[s.k])return;const cur=this.choisies()[s.k];let l=libres(s.k);if(l.length>1&&cur)l=l.filter(x=>x.i!=cur.i);if(!l.length)return;
    this.poser(s.k,fiche(l[Math.random()*l.length|0],cur?.t));faits.push(s.k)});return this.maj(faits)}
  if(a=='essayer'){const l=this.idees()[b.dataset.n].l;this.force={};const t={};l.forEach(x=>t[place(x.p)]=fiche(x,T[place(x.p)]?.t));T=t;noter();this.maj(Object.keys(t));return this.shadowRoot.querySelector('.act').scrollIntoView({behavior:'smooth',block:'center'})}
  if(a=='panier')return this.ajouter()})}
maj(neufs){this.shadowRoot.querySelector('dialog')?.close();this.neuf=new Set(neufs);this.dessiner();this.neuf=new Set()}
ouvrir(k){const R=this.shadowRoot,d=R.querySelector('dialog'),s=SLOTS.find(s=>s.k==k),c=this.choisies()[k],l=dispo(k);
 d.setAttribute('aria-label',tf(s.choix));
 d.innerHTML=`<div class="f-t"><b>${tr(s.choix)}</b><button data-a="fermer" aria-label="${tr('Fermer')}">×</button></div>${l.length?`<div class="choix">${l.map(({p,i})=>`<button data-a="choisir" data-k="${k}" data-i="${i}" class="${c?.i==i?'on':''}" aria-pressed="${c?.i==i}" ${epuise(p)?'disabled':''}>${photo(p)}<small>${e(p.nom)}</small><b>${epuise(p)?tr('Épuisé'):eur(p.prix)}</b></button>`).join('')}</div>`:`<p class="neant">${tr('Rien ici pour le moment. Reviens bientôt.')}</p>`}${c?`<button class="oter" data-a="oter" data-k="${k}">${tr('Retirer de la tenue')}</button>`:''}`;
 d.showModal();d.scrollTop=0}
ajouter(){const c=this.choisies(),l=Object.entries(c);if(!l.length)return;
 const manque=l.filter(([,r])=>tailles(r.p).length&&!r.t);
 if(manque.length){const R=this.shadowRoot;manque.forEach(([k])=>R.querySelector(`.tl[data-l="${k}"]`)?.classList.add('ko'));
  R.querySelector('.msg').textContent=tf('Choisis ta taille : {x}',{x:manque.map(([k])=>tf(SLOTS.find(s=>s.k==k).nom)).join(', ')});R.querySelector('.tl.ko select')?.focus();return}
 const avant=etatCadeau()?.p>=100;
 l.forEach(([,r])=>{cart.push(r.i);sz.push(r.t)});saveCart();render();drawer();
 }
idees(){const froid=x=>/doudoune|veste|parka|manteau|bonnet/.test(net(x.p.nom+' '+x.p.categorie))?1:0;
 const vues=new Set();
 return [['Petit budget',(a,b)=>a.p.prix-b.p.prix],['Grand froid',(a,b)=>froid(b)-froid(a)||b.p.prix-a.p.prix],['Les favoris',(a,b)=>!!b.p.bestseller-!!a.p.bestseller]]
 .map(([nom,tri])=>({nom,l:QUATRE.map(s=>libres(s.k).sort(tri)[0]).filter(Boolean)}))
 .filter(o=>{const c=o.l.map(x=>x.i).join();if(o.l.length<2||vues.has(c))return false;vues.add(c);return true})}
dessiner(){const R=this.shadowRoot,c=this.choisies(),l=Object.values(c),n=QUATRE.filter(s=>c[s.k]).length,total=l.reduce((t,r)=>t+(+r.p.prix||0),0),fp=this.dataset.produit!=null,page=this.dataset.mode=='page',ouvert=R.querySelector('dialog')?.open;
 if(ouvert)return;
 const tuile=s=>{const r=c[s.k],anim=this.neuf.has(s.k)?' pose':'';return r?`<div class="case plein ${s.k}${anim}" style="animation-delay:${SLOTS.indexOf(s)*70}ms"><button class="voir" data-a="ouvrir" data-k="${s.k}" aria-label="${tr(s.choix)} (${e(r.p.nom)})"><span class="lab">${tr(s.nom)}</span>${photo(r.p)}<span class="et"><span>${e(r.p.nom)}</span><b>${eur(r.p.prix)}</b></span></button><button class="x" data-a="oter" data-k="${s.k}" aria-label="${tr('Retirer de la tenue')}">×</button></div>`
  :`<button class="case rien ${s.k}" data-a="ouvrir" data-k="${s.k}" aria-label="${tr(s.choix)}">${svg(s.ic)}<b>${tr(s.nom)}</b>${dispo(s.k).length?'<i aria-hidden="true">+</i>':`<small>${tr('Bientôt')}</small>`}</button>`};
 const ligne=(s,j)=>{const r=c[s.k];return `<div class="sc ${r?'ok':''} ${this.neuf.has(s.k)?'pose':''}" style="--d:${j*90}ms"><button data-a="ouvrir" data-k="${s.k}">${r&&r.p.image?photo(r.p):`<span class="img">${svg(s.ic)}</span>`}<span class="tx"><b>${tr(s.nom)}</b><small>${r?e(r.p.nom)+' · '+eur(r.p.prix):tr(dispo(s.k).length?s.choix:'Bientôt')}</small></span>${r?'':'<i aria-hidden="true">+</i>'}</button>${r?`<button class="x" data-a="oter" data-k="${s.k}" aria-label="${tr('Retirer de la tenue')}">×</button>`:''}</div>`};
 const g=D.panier,euro=+g.montantCadeau>0,but=euro?+g.montantCadeau:+g.articlesPourCadeau,fait=euro?sum()+total:cart.length+l.length,reste=but-fait;
 const cadeau=g.cadeau&&but>0&&l.length?`<div class="cad ${reste<=0?'ok':''}">${reste<=0?''+tr('Ta tenue débloque : {x}',{x:g.cadeau}):tr('Plus que {n} pour : {x}',{n:euro?eur(reste):reste,x:g.cadeau})}<span class="jauge"><i style="width:${Math.min(100,fait/but*100)}%"></i></span></div>`:'';
 setTimeout(()=>this.vu=1);
 R.innerHTML=`<style>${CSS}${PLUS}${MINI}</style>${fp?`<h2>${tr('Ne repars pas avec')} <em>${tr('une seule pièce')}</em></h2><p class="intro">${tr(Object.keys(this.force).length?'Celle-ci est déjà dans ton look. Ajoute le reste : tout part au panier en un clic.':'Choisis ce qui ira avec : tout part au panier en un clic.')}</p>`:''}
<div class="act"><button class="hasard" data-a="hasard">${tr('Tenue surprise')}</button>${l.length?`<button class="vider" data-a="vider">${tr('Tout vider')}</button>`:''}</div>
<div class="grille"><div class="carte"><div class="bloc"><h4>${tr('Vêtements')}</h4><div class="plat">${QUATRE.map(tuile).join('')}</div></div><div class="bloc"><h4>${tr('Accessoires')}</h4><div class="sous">${SLOTS.slice(4).filter(x=>x.k=='sacoche'||dispo(x.k).length).map(tuile).join('')}</div></div>${page&&l.length?`<div class="flot ${this.tot?'':'arrive'}"><span><small>${tr('{n} sur 4 pièces',{n})}</small><strong data-tot>${eur(total)}</strong></span><button data-a="panier">${tr('Ajouter au panier')}</button></div>`:''}</div>
<div class="recap"><div class="tot"><span><b>${tr('Ta tenue')}</b><small>${tr('{n} sur 4 pièces',{n})}</small></span><strong data-tot>${eur(total)}</strong></div>
${total&&codeActif()?`<p class="code">${tr('Soit {p} avec le code {c}',{p:eur(total*(1-g.remisePourcent/100)),c:g.code})}</p>`:''}
<div class="pts" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
${SLOTS.filter(s=>c[s.k]&&tailles(c[s.k].p).length>1).map(s=>{const r=c[s.k];return `<label class="tl" data-l="${s.k}"><span><b>${tr(s.nom)}</b><small>${e(r.p.nom)}</small></span><select data-k="${s.k}" aria-label="${tr('Taille')} ${tr(s.nom)}"><option value="">${tr('Taille')}</option>${tailles(r.p).map(t=>`<option ${t==r.t?'selected':''}>${e(t)}</option>`).join('')}</select></label>`}).join('')}
${cadeau}<button class="cta" data-a="panier" ${l.length?'':'disabled'}>${tr(l.length?'Ajouter la tenue au panier':'Choisis une première pièce')}</button><p class="msg" role="status"></p></div></div>
${page&&this.idees().length?`<div class="idees"><h3>${tr('Besoin d’une idée ?')}</h3><div class="liste-i">${this.idees().map((o,i)=>`<div class="idee"><div><span>${tr(o.nom)}</span><span>${eur(o.l.reduce((t,x)=>t+(+x.p.prix||0),0))}</span></div><div class="minis">${o.l.map(x=>photo(x.p)).join('')}</div><button data-a="essayer" data-n="${i}">${tr('Essayer cette tenue')}</button></div>`).join('')}</div></div>`:''}
<dialog></dialog>`}}
const PLUS=`
.carte{padding:12px;border:1px solid #ffffff1f;background:#151011}.carte h4{color:#fff;font-style:normal;text-transform:none}
.plat{grid-template-areas:"tete haut" "bas pieds";grid-template-rows:none}.plat .case{height:184px}
.sous{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sous .case{height:136px;border-radius:16px}
.case{width:100%;border-radius:18px;transition:scale .2s,border-color .2s}.case:active{scale:.97}
.rien{background:#ffffff08;border:1px solid #ffffff30;color:#fff}.rien:hover{background:#ffffff12;border-color:var(--a)}
.rien b,.rien small{color:#fff;font-style:normal;text-transform:none;font-size:13px}.rien i{width:28px;height:28px;font-size:19px}.rien svg{width:42px;height:42px}
.sous .rien{gap:6px}.sous .rien svg{width:30px;height:30px}.sous .rien i{display:none}
.plein{background:#fff;border:2px solid var(--a);color:#120404}.plein .img{background:#fff;color:#120404}
.lab{display:block;padding:7px 10px;font-size:12px;font-weight:800;border-bottom:1px solid #0000001a}
.plein .et{background:#120d0e;color:#fff}.plein .x{top:4px;right:4px;width:28px;height:28px}
.sous .lab{font-size:11px;padding:5px 7px}.sous .et{padding:4px 7px 6px}.sous .et span{font-size:10.5px}.sous .et b{font-size:12px}
.roul{position:absolute;inset:0;z-index:2;display:grid;overflow:hidden;background:#fff}.roul .img{width:100%;height:100%;background:#fff;animation:defile .09s linear infinite}@keyframes defile{from{translate:0 -16px;filter:blur(2px)}to{translate:0 16px}}
.hasard{flex:1;justify-content:center;min-height:52px;font-weight:900}
.recap{background:#0b0809}.tot strong{font-size:34px;font-variant-numeric:tabular-nums}
.flot{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:12px 58px 0 0;padding:7px 7px 7px 18px;border-radius:40px;background:#fff;color:#120404;box-shadow:0 14px 34px #000c}
.flot small{display:block;font-size:11px;font-weight:700}.flot strong{font-size:19px;font-weight:900}.flot button{min-height:46px;padding:0 14px;border-radius:30px;background:var(--grad,var(--a));color:#fff;font-weight:900}
.arrive{animation:surgit .4s ease-out both}@keyframes surgit{from{opacity:0;translate:0 20px}}
.choix button{background:#ffffff08;animation:surgit .35s ease-out backwards}.choix button:nth-child(2){animation-delay:.05s}.choix button:nth-child(3){animation-delay:.1s}.choix button:nth-child(n+4){animation-delay:.15s}
.choix .img{background:#fff;color:#120404}
.img{grid-template:minmax(0,1fr)/minmax(0,1fr)}.img>img,.img>video{width:100%;height:100%;min-width:0;min-height:0;object-fit:contain!important;object-position:center!important}
:host([data-produit]) .plat .case{height:148px}:host([data-produit]) .sous .case{height:108px}
@container (min-width:700px){.recap{position:sticky;top:90px}}
*{animation:none!important;transition:none!important}
.carte{padding:0;border:0;background:none;box-shadow:none}
.bloc{padding:12px;margin-bottom:10px;border:1px solid #ffffff1f;border-radius:20px;background:#151011}
.carte .bloc h4{margin:0 0 10px;font-size:15px}
.carte .plat,.carte .sous{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:none;gap:8px}
.carte .case{grid-area:auto!important;position:relative;height:92px!important;border-radius:14px;overflow:hidden}
.carte button.rien{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:14px;padding:0 14px;text-align:left}
.carte .rien svg{width:34px;height:34px;flex:none;margin:0 8px}
.carte .rien b{flex:1;font-size:15px}.carte .rien small{opacity:.6}
.carte .sous .rien i{display:grid}.carte .rien i{margin:0;flex:none}
.carte .case.plein{background:#1d1718!important;border:1px solid var(--a);color:#fff}
.carte .plein>.voir{display:grid;grid-template-columns:76px minmax(0,1fr);grid-template-rows:1fr auto;column-gap:12px;padding:7px 42px 7px 7px;height:100%}
.carte .plein .img{grid-column:1;grid-row:1/3;position:relative;width:76px;height:76px;aspect-ratio:1;padding:0;border-radius:10px;overflow:hidden;background:#fff!important}
.carte .plein .img>*{position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px);object-fit:contain}
.carte .plein .lab{grid-column:2;align-self:end;border:0;padding:0;font-size:11px;opacity:.65}
.carte .plein .et{grid-column:2;grid-row:2;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:0 0 10px;background:none;color:#fff}
.carte .et span{font-size:13px;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.carte .et b{font-size:15px}
.carte .plein .x{top:50%;right:8px;translate:0 -50%}`;
const MINI=((h)=>`
.img img,.img video{object-fit:cover!important}
.carte .plein .img>*{inset:0;width:100%;height:100%;object-fit:cover!important}
${h}{font-size:13px}
${h} h2{margin:0;font-size:18px;line-height:1.2}
${h} .intro{margin:4px 0 0;font-size:12px;opacity:.75}
${h} .act{display:flex;align-items:center;gap:10px;margin:10px 0 8px}
${h} .hasard{min-height:40px;margin:0;font-size:12.5px}
${h} .vider{margin:0;font-size:12px}
${h} .carte h4{display:none}
${h} .bloc{padding:0;margin:0 0 7px;border:0;background:none}
${h} .carte .plat,${h} .carte .sous{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
${h} .carte .case:last-child:nth-child(odd){grid-column:1/-1!important}
${h} .carte .case{height:58px!important;border-radius:14px}
${h} .carte button.rien{gap:8px;padding:0 9px}
${h} .carte .rien svg{width:24px;height:24px;margin:0}
${h} .carte .rien b{font-size:12.5px}
${h} .carte .rien i{width:22px;height:22px;font-size:16px}
${h} .carte .rien small{font-size:10px}
${h} .carte .plein>.voir{grid-template-columns:44px minmax(0,1fr);column-gap:8px;padding:6px 24px 6px 6px;align-content:center}
${h} .carte .plein .img{width:44px;height:44px;border-radius:9px}
${h} .carte .plein .lab{display:none}
${h} .carte .plein .et{grid-column:2;grid-row:1/3;align-self:center;gap:0;padding:0}
${h} .carte .et span{font-size:11.5px}${h} .carte .et b{font-size:13px}
${h} .carte .plein .x{top:4px;right:4px;translate:none;width:22px;height:22px;font-size:14px}
${h} .recap{margin-top:3px;padding:12px 13px;border-radius:18px}
${h} .recap:has(.cta:disabled){display:none}
${h} .tot{align-items:center}${h} .tot b{font-size:15px}${h} .tot strong{font-size:23px}
${h} .pts{margin:8px 0}${h} .pts i{height:3px}
${h} .tl{padding:5px 0}${h} .tl select{min-height:36px}
${h} .cad{margin:6px 0 0;font-size:11.5px}
${h} .cta{min-height:44px;margin-top:9px;font-size:13px}
${h} .msg:not(:empty){margin-top:6px}`)(':host(:not([data-mode=page]))')+`
:host([data-produit]){padding:16px 11px!important;border-radius:24px}`;
const calme=()=>true,P=Tenue.prototype,cc=P.connectedCallback,dess=P.dessiner,maj=P.maj;
/* entrée en cascade quand la section arrive à l’écran */
P.connectedCallback=function(){cc.call(this);if(calme())return;const io=new IntersectionObserver(v=>{if(!v[0].isIntersecting)return;io.disconnect();
this.shadowRoot.querySelectorAll('.case').forEach((t,i)=>t.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:450,delay:i*60,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'}))},{threshold:.1});io.observe(this)};
/* total qui défile + tampon quand les 4 pièces sont là */
P.dessiner=function(){const R=this.shadowRoot;if(R.querySelector('dialog')?.open)return;const avant=this.tot||0,nb=this.nb;dess.call(this);
const c=this.choisies(),tot=Object.values(c).reduce((t,r)=>t+(+r.p.prix||0),0),n=QUATRE.filter(s=>c[s.k]).length;this.tot=tot;this.nb=n;
if(avant!=tot&&!calme()){const t0=performance.now(),pas=t=>{const k=Math.max(0,Math.min(1,(t-t0)/900));R.querySelectorAll('[data-tot]').forEach(x=>x.textContent=eur(k<1?Math.round(avant+(tot-avant)*(1-(1-k)**3)):tot));if(k<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)}};
/* tenue surprise façon machine à sous */
P.maj=function(neufs){maj.call(this,neufs);if(neufs.length<2||calme())return;neufs.forEach((k,i)=>{const t=this.shadowRoot.querySelector('.case.'+k),l=libres(k).filter(x=>x.p.image);if(!t||l.length<2)return;
t.classList.remove('pose');const o=document.createElement('span');o.className='roul';t.append(o);let j=i;const tour=()=>o.innerHTML=photo(l[j++%l.length].p);tour();const h=setInterval(tour,90);
setTimeout(()=>{clearInterval(h);o.remove();t.animate([{transform:'scale(1.12)'},{transform:'scale(.95)'},{transform:'none'}],{duration:420,easing:'ease-out'})},600+i*300)})};
customElements.define('ma-tenue',Tenue);

/* ---- Traductions ---- */
Object.entries({
'Crée ta tenue':'Build your outfit|Crea tu conjunto|Stell dein Outfit zusammen|Crea il tuo outfit|Stel je outfit samen|Cria o teu look|صمّم إطلالتك',
'De la casquette aux sneakers : choisis chaque pièce et ajoute toute ta tenue au panier en une fois.':'From cap to sneakers: pick each piece and add your whole outfit to the cart in one go.|De la gorra a las zapatillas: elige cada prenda y añade todo el conjunto a la cesta de una vez.|Von der Cap bis zu den Sneakern: Wähle jedes Teil und leg dein ganzes Outfit auf einmal in den Warenkorb.|Dal cappellino alle sneaker: scegli ogni capo e aggiungi tutto l’outfit al carrello in una volta.|Van pet tot sneakers: kies elk item en leg je hele outfit in één keer in je winkelwagen.|Do boné às sapatilhas: escolhe cada peça e junta todo o look ao carrinho de uma vez.|من القبعة إلى الحذاء: اختر كل قطعة وأضف إطلالتك كاملة إلى السلة دفعة واحدة.',
'Tu es le styliste. Touche une case, choisis ta pièce, règle tes tailles : ta tenue est prête.':'You’re the stylist. Tap a box, pick your piece, set your sizes: your outfit is ready.|Tú eres el estilista. Toca una casilla, elige tu prenda y tus tallas: tu conjunto está listo.|Du bist der Stylist. Tippe ein Feld an, wähle dein Teil und deine Größen: fertig ist dein Outfit.|Lo stilista sei tu. Tocca un riquadro, scegli il capo e le taglie: il tuo outfit è pronto.|Jij bent de stylist. Tik op een vak, kies je item en je maten: je outfit is klaar.|O estilista és tu. Toca numa caixa, escolhe a peça e os tamanhos: o teu look está pronto.|أنت المنسّق. المس خانة، اختر قطعتك ومقاساتك: إطلالتك جاهزة.',
'Voir des idées de tenues':'See outfit ideas|Ver ideas de conjuntos|Outfit-Ideen ansehen|Vedi idee di outfit|Bekijk outfit-ideeën|Ver ideias de looks|شاهد أفكار الإطلالات',
'Complète':'Complete|Completa|Vervollständige|Completa|Maak|Completa|أكمل','ta tenue':'your outfit|tu conjunto|dein Outfit|il tuo outfit|je outfit af|o teu look|إطلالتك',
'Cette pièce est déjà dedans. Choisis le reste autour.':'This piece is already in. Pick the rest around it.|Esta prenda ya está dentro. Elige el resto.|Dieses Teil ist schon dabei. Wähle den Rest dazu.|Questo capo è già dentro. Scegli il resto.|Dit item zit er al in. Kies de rest erbij.|Esta peça já está incluída. Escolhe o resto.|هذه القطعة مضافة. اختر الباقي.',
'Choisis les pièces qui iront avec.':'Pick the pieces to go with it.|Elige las prendas que combinen.|Wähle passende Teile dazu.|Scegli i capi da abbinare.|Kies de items die erbij passen.|Escolhe as peças que combinam.|اختر القطع التي تناسبها.',
'Casquette':'Cap|Gorra|Cap|Cappellino|Pet|Boné|قبعة','Haut':'Top|Parte de arriba|Oberteil|Sopra|Bovenstuk|Parte de cima|القطعة العلوية','Bas':'Bottoms|Parte de abajo|Unterteil|Sotto|Broek|Parte de baixo|القطعة السفلية','Chaussures':'Shoes|Zapatillas|Schuhe|Scarpe|Schoenen|Calçado|أحذية','Accessoire':'Accessory|Accesorio|Accessoire|Accessorio|Accessoire|Acessório|إكسسوار',
'Choisis une casquette':'Pick a cap|Elige una gorra|Wähle eine Cap|Scegli un cappellino|Kies een pet|Escolhe um boné|اختر قبعة','Choisis un haut':'Pick a top|Elige la parte de arriba|Wähle ein Oberteil|Scegli un capo sopra|Kies een bovenstuk|Escolhe a parte de cima|اختر قطعة علوية','Choisis un bas':'Pick bottoms|Elige la parte de abajo|Wähle ein Unterteil|Scegli un capo sotto|Kies een broek|Escolhe a parte de baixo|اختر قطعة سفلية','Choisis une paire':'Pick a pair|Elige un par|Wähle ein Paar|Scegli un paio|Kies een paar|Escolhe um par|اختر حذاءً','Choisis un accessoire':'Pick an accessory|Elige un accesorio|Wähle ein Accessoire|Scegli un accessorio|Kies een accessoire|Escolhe um acessório|اختر إكسسواراً',
'Tenue surprise':'Surprise outfit|Conjunto sorpresa|Überraschungs-Outfit|Outfit a sorpresa|Verrassingsoutfit|Look surpresa|إطلالة مفاجئة','Tout vider':'Clear all|Vaciar|Alles leeren|Svuota tutto|Alles wissen|Limpar tudo|مسح الكل',
'Ajoute un accessoire':'Add an accessory|Añade un accesorio|Accessoire hinzufügen|Aggiungi un accessorio|Voeg een accessoire toe|Junta um acessório|أضف إكسسواراً','En option':'Optional|Opcional|Optional|Facoltativo|Optioneel|Opcional|اختياري',
'Ta tenue':'Your outfit|Tu conjunto|Dein Outfit|Il tuo outfit|Je outfit|O teu look|إطلالتك','{n} sur 4 pièces':'{n} of 4 pieces|{n} de 4 prendas|{n} von 4 Teilen|{n} di 4 capi|{n} van 4 items|{n} de 4 peças|{n} من 4 قطع',
'Soit {p} avec le code {c}':'{p} with code {c}|{p} con el código {c}|{p} mit dem Code {c}|{p} con il codice {c}|{p} met code {c}|{p} com o código {c}|{p} مع الرمز {c}',
'Ta tenue débloque : {x}':'Your outfit unlocks: {x}|Tu conjunto desbloquea: {x}|Dein Outfit schaltet frei: {x}|Il tuo outfit sblocca: {x}|Je outfit ontgrendelt: {x}|O teu look desbloqueia: {x}|إطلالتك تمنحك: {x}',
'Bientôt':'Soon|Pronto|Bald|Presto|Binnenkort|Em breve|قريباً',
'Taille':'Size|Talla|Größe|Taglia|Maat|Tamanho|المقاس','Choisis ta taille : {x}':'Choose your size: {x}|Elige tu talla: {x}|Wähle deine Größe: {x}|Scegli la taglia: {x}|Kies je maat: {x}|Escolhe o tamanho: {x}|اختر المقاس: {x}',
'Ajouter la tenue au panier':'Add outfit to cart|Añadir el conjunto a la cesta|Outfit in den Warenkorb|Aggiungi l’outfit al carrello|Outfit in winkelwagen|Juntar o look ao carrinho|أضف الإطلالة إلى السلة','Choisis une première pièce':'Pick a first piece|Elige una primera prenda|Wähle ein erstes Teil|Scegli un primo capo|Kies een eerste item|Escolhe a primeira peça|اختر أول قطعة',
'Rien ici pour le moment. Reviens bientôt.':'Nothing here yet. Check back soon.|Todavía no hay nada. Vuelve pronto.|Noch nichts da. Schau bald wieder vorbei.|Ancora niente. Torna presto.|Nog niets hier. Kom snel terug.|Ainda nada aqui. Volta em breve.|لا شيء هنا بعد. عد قريباً.',
'Retirer de la tenue':'Remove from outfit|Quitar del conjunto|Aus dem Outfit entfernen|Togli dall’outfit|Uit outfit halen|Retirar do look|إزالة من الإطلالة',
'Besoin d’une idée ?':'Need an idea?|¿Necesitas ideas?|Brauchst du eine Idee?|Ti serve un’idea?|Inspiratie nodig?|Precisas de ideias?|تحتاج فكرة؟','Petit budget':'On a budget|Presupuesto ajustado|Kleines Budget|Piccolo budget|Klein budget|Pouco orçamento|ميزانية صغيرة','Grand froid':'Deep winter|Mucho frío|Eiskalt|Gran freddo|Winterkou|Muito frio|للبرد القارس','Les favoris':'Favourites|Favoritos|Favoriten|I preferiti|Favorieten|Favoritos|المفضلة','Essayer cette tenue':'Try this outfit|Probar este conjunto|Dieses Outfit testen|Prova questo outfit|Probeer deze outfit|Experimentar este look|جرّب هذه الإطلالة',
'Nouveau':'New|Nuevo|Neu|Novità|Nieuw|Novo|جديد'
}).forEach(([k,v])=>TRAD[norm(k)]??=v.split('|'));

/* ---- Page dédiée, menus ---- */
const page0=page;
page=function(h){return h=='ma-tenue'?`<section class="tn-page"><h2>${br(D.titres.tenue)}</h2><p class="tn-s">Tu es le styliste. Touche une case, choisis ta pièce, règle tes tailles : ta tenue est prête.</p><ma-tenue data-mode="page"></ma-tenue>${looks()}</section>`:page0(h)};
const menu0=drawer;
drawer=function(mode){menu0(mode);if(mode!='menu')return;
$('#side h4')?.insertAdjacentHTML('afterend',`<a class="mi tn-mi" href="#ma-tenue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 3 0 0 1-8 0z"/></svg><span><b>${tr('Crée ta tenue')}</b><small>${['Casquette','Haut','Bas','Chaussures'].map(x=>tr(x)).join(', ')}</small></span></a>`)};
const draw0=draw;
draw=function(){draw0();$('#head nav a[href="#suivi"]')?.insertAdjacentHTML('beforebegin',`<a href="#ma-tenue">${tr('Crée ta tenue')}</a>`)};

/* ---- Admin : titre, affichage et place de chaque produit ---- */
[...DEF.produits,...D.produits,NEW.produits].forEach(p=>p.tenue??='');
L.tenue='Place dans « Crée ta tenue »';
const field0=field;
field=function(v,p,k,flat){
if(k=='tenue'&&p.startsWith('produits.'))return `<label>${L.tenue}<select data-p="${p}">${[['','Automatique (d’après le nom)'],['tete','Casquette'],['haut','Haut'],['bas','Bas'],['pieds','Chaussures'],...SLOTS.slice(4).map(x=>[x.k,x.nom]),['non','Ne pas proposer']].map(([a,b])=>`<option value="${a}" ${a==(v||'')?'selected':''}>${b}</option>`).join('')}</select></label>`;
return field0(v,p,k,flat)};
TABS.push(['tenue','Crée ta tenue','titres.tenue']);GR['Accueil'].push('tenue');
const looks=()=>'<ma-looks></ma-looks>';
customElements.define('ma-looks',class extends HTMLElement{
connectedCallback(){
 const l=(D.extras.looks||[]).filter(x=>x.media),R=this.shadowRoot||this.attachShadow({mode:'open'});
 R.innerHTML=`<style>:host{display:block;max-width:980px;margin:30px auto;text-align:center}h3{font:italic 900 23px Archivo,sans-serif;text-transform:uppercase;margin:0}p{margin:6px 14px}.lk{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:14px}figure{flex:0 0 min(76%,300px);margin:0;aspect-ratio:9/14;border-radius:26px;overflow:hidden;background:#0E0B0B;color:#FFFFFF;display:grid;place-items:center;scroll-snap-align:center}img,video{width:100%;height:100%;object-fit:cover}button{width:48px;height:48px;border-radius:50%;margin:0 6px;border:2px solid;background:none;color:inherit;font-size:22px}</style><h3>${tr('Les tenues composées')}</h3><p>${tr('Regarde les tenues en vidéo pour te projeter avant de choisir la tienne.')}</p><div class="lk">${l.length?l.map(x=>`<figure>${media(x.media,'Tenue')}</figure>`).join(''):`<figure><p>${tr('Les looks arrivent bientôt')}</p></figure>`}</div><button data-s="-1" aria-label="Précédent">‹</button><button data-s="1" aria-label="Suivant">›</button>`;
 const z=R.querySelector('.lk');
 R.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>z.scrollBy({left:280*b.dataset.s,behavior:'smooth'}));
 R.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})});
 clearInterval(this.t);this.t=setInterval(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||z.matches(':hover,:active'))return;const fin=z.scrollLeft+z.clientWidth>=z.scrollWidth-5;z.scrollTo({left:fin?0:z.scrollLeft+z.firstElementChild.offsetWidth+12,behavior:'smooth'})},3500)}
disconnectedCallback(){clearInterval(this.t)}});
const adminT=admin;
admin=function(){const h=adminT();if(atab!='tenue')return h;const t=document.createElement('template');t.innerHTML=h;const z=t.content.querySelector('.adm');if(!z?.querySelector('.atabs'))return h;
D.extras.looks||=[];const A=SLOTS.slice(4),K=A.map(x=>x.k);
z.insertAdjacentHTML('beforeend',`<div class="box"><h3>Slide des tenues (photos / vidéos)</h3>${xtra('looks')}</div><div class="box"><h3>Accessoires de la tenue</h3><div class="ap-c">${A.map(x=>`<button data-acc="${x.k}">+ ${x.nom}</button>`).join('')}</div>${D.produits.map((p,i)=>K.includes(place(p))?`<details class="it" data-q="${e(p.nom.toLowerCase())}"><summary>${e(p.nom)}</summary>${field(p,'produits.'+i,'',1)}<button data-del="produits.${i}">Supprimer</button></details>`:'').join('')}</div>`);return t.innerHTML};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-acc]');if(!b)return;D.produits.push({...structuredClone(NEW.produits),nom:'Nouvel accessoire '+(D.produits.length+1),tenue:b.dataset.acc});save();render()});
document.head.insertAdjacentHTML('beforeend',`<style>
@media(max-width:700px){.adm{width:100%;padding:12px 10px 160px!important;overflow-x:hidden}.adm .box{padding:12px;min-width:0}.adm input:not([type=checkbox],[type=range]),.adm select,.adm textarea{width:100%;min-width:0;min-height:48px;font-size:16px!important;box-sizing:border-box}.adm input[type=checkbox]{width:24px;height:24px}.adm button,.adm .btn{min-height:46px}.adm .atabs{grid-template-columns:1fr 1fr!important}.adm summary{min-height:48px;display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}.adm img,.adm video{max-width:100%}.adm table{display:block;overflow-x:auto}.ab{flex-wrap:wrap}.ab input{flex:1 0 100%;order:-1;font-size:16px}.ab button{flex:1}}</style>`);
render();
})();
