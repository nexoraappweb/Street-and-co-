
/* ===== Admin : analyses, annuler / rétablir, outils ===== */
(()=>{
const SC=window.SC,K={visite:'Visites',produit:'Vues produit',panier:'Ajouts au panier',commande:'Commandes'};
let EV=null,etat='',per=7,vu='';
const suivre=(t,ref='',val=0)=>{if(get('sc_moi',0)||SC&&get('sc_sess',null))return;const v={t,ref:String(ref).slice(0,120),val:+val||0};
if(SC)SC.envoyer(v).catch(()=>{});else set('sc_ev',[...get('sc_ev',[]),{...v,at:new Date().toISOString()}].slice(-3000))};
try{if(!sessionStorage.sc_v&&!location.hash.startsWith('#admin')){sessionStorage.sc_v=1;suivre('visite')}}catch{}
const p0=product;product=i=>{const h=p0(i);if(D.produits[i]&&vu!=location.hash){vu=location.hash;suivre('produit',D.produits[i].nom)}return h};
let nc=cart.length;document.addEventListener('click',()=>setTimeout(()=>{if(cart.length>nc)suivre('panier');nc=cart.length},60));
addEventListener('hashchange',()=>{if(location.hash!='#merci')return;try{const o=Object.values(get('users',{})).flatMap(u=>u.cmd||[]).find(o=>o.num==last);if(o&&sessionStorage.sc_c!=o.num){sessionStorage.sc_c=o.num;suivre('commande',o.num,o.total)}}catch{}});

let prec=JSON.stringify(D),H=[],R=[],th=0;const s1=save;
save=()=>{s1();const n=JSON.stringify(D);if(n==prec)return;if(Date.now()-th>1200){H.push(prec);H.splice(0,H.length-30)}th=Date.now();prec=n;R=[]};
const aller=(de,vers)=>{if(!de.length)return;vers.push(prec);D=JSON.parse(de.pop());prec=JSON.stringify(D);th=0;s1();render()};

const raz=()=>get('sc_raz',[]);
const apres=v=>{const s=(raz().at(-1)||{})[v.t];return !s||new Date(v.at)>new Date(s)};
let du='',au='',met='ca';
const M={ca:'Chiffre d’affaires',commande:'Commandes',visite:'Visites',produit:'Vues produit'};
const jour=(x=new Date())=>{const d=new Date(x);d.setHours(0,0,0,0);return d};
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function bornes(){const fin=plus(jour(),1);
if(per==-1)return[du?new Date(du+'T00:00'):new Date(0),au?plus(new Date(au+'T00:00'),1):fin];
return[per?plus(jour(),1-per):new Date(0),fin]}
const entre=(a,b)=>(EV||[]).filter(v=>apres(v)&&new Date(v.at)>=a&&new Date(v.at)<b);
const liste=()=>entre(...bornes());
const mesure=(l,k)=>{const x=l.filter(v=>v.t==(k=='ca'?'commande':k));return k=='ca'?x.reduce((a,v)=>a+(+v.val||0),0):x.length};
const lire=()=>{if(EV||etat=='…')return;if(!SC){EV=get('sc_ev',[]);return}etat='…';SC.lire().then(l=>{EV=l;etat=''}).catch(x=>{EV=[];etat=x.message}).finally(render)};
const btn=(o,t,c='',v='')=>`<button type="button" class="${c}" data-o="${o}" data-v="${v}">${t}</button>`;

function tdb(){lire();const l=liste();
const top=Object.entries(l.filter(v=>v.t=='produit').reduce((a,v)=>(a[v.ref]=(a[v.ref]||0)+1,a),Object.create(null))).sort((a,b)=>b[1]-a[1]).slice(0,5);
const pb=[],ajout=(q,t,tab)=>q&&pb.push(`<div class="ap-l"><span>${q} ${t}</span><button type="button" class="line" data-at="${tab}">Corriger</button></div>`);
ajout(D.produits.filter(p=>!p.image).length,'produit(s) sans photo','produits');
ajout(D.produits.filter(p=>!(p.prix>0)).length,'produit(s) sans prix','produits');
ajout((D.faq||[]).filter(f=>/à compléter/i.test(f.reponse)).length,'réponse(s) FAQ à compléter','faq');
ajout((D.pages||[]).filter(p=>/à compléter/i.test(p.contenu)).length,'page(s) légale(s) à compléter','pages');
let[a,b]=bornes();const cmp=+a>0?entre(new Date(a-(b-a)),a):null;
if(!+a)a=jour(l.reduce((m,v)=>Math.min(m,new Date(v.at)),Date.now()));
const nj=Math.round((b-a)/864e5),mode=nj<=1?'h':nj<=92?'d':'m';
const cle=d=>mode=='h'?d.getHours()+' h':d.toLocaleDateString('fr-FR',mode=='d'?{day:'2-digit',month:'2-digit'}:{month:'short',year:'2-digit'});
const G=new Map();for(let d=new Date(a);d<b&&d<=new Date();mode=='h'?d.setHours(d.getHours()+1):mode=='d'?d.setDate(d.getDate()+1):d.setMonth(d.getMonth()+1,1))G.set(cle(d),[]);
l.forEach(v=>G.get(cle(new Date(v.at)))?.push(v));
const pts=[...G].map(([k,x])=>[k,mesure(x,met)]),max=Math.max(1,...pts.map(p=>p[1])),fmt=v=>met=='ca'?eur(v):v;
const carte=(t,f,k,fx=eur)=>{const v=f(l),p=cmp&&f(cmp),d=p?(v-p)/p*100:null;
return `<div>${t}<b>${fx(v)}</b><small>${d==null?'Pas de comparaison':(d>=0?'▲ +':'▼ ')+d.toFixed(0)+' % vs période précédente'}</small>${k?btn('raz','Remettre à zéro','line',k):''}</div>`};
const nb=k=>x=>mesure(x,k),ent=v=>v;
return `<style>.ap-k div{border:1px solid #8883;border-radius:14px;padding:12px}.ap-k small{display:block;opacity:.7}.ap .ap-g button{flex:1;min-width:0;min-height:2px;margin:0;padding:0;border:0;box-shadow:none;border-radius:4px 4px 0 0;background:var(--grad,var(--a))}</style>
<div class="box">${etat=='…'?'<p>Chargement…</p>':etat?`<p role="alert">Statistiques indisponibles : ${e(etat)}. As-tu exécuté analyses.sql dans Supabase ?</p>`:''}${SC?'':'<p>Supabase non détecté : seul cet appareil est compté.</p>'}
<div class="ap-c">${[[1,'Aujourd’hui'],[7,'7 jours'],[30,'30 jours'],[90,'90 jours'],[0,'Tout']].map(([v,t])=>btn('per',t,per==v?'':'soft',v)).join('')}</div>
<div class="ap-c"><label>Du <input type="date" id="ad-du" value="${du}"></label><label>au <input type="date" id="ad-au" value="${au}"></label></div>
<div class="ap-k">${carte('Chiffre d’affaires',nb('ca'))}${carte('Commandes',nb('commande'),'commande',ent)}
${carte('Panier moyen',x=>mesure(x,'ca')/(mesure(x,'commande')||1))}${carte('Visites',nb('visite'),'visite',ent)}
${carte('Vues produit',nb('produit'),'produit',ent)}${carte('Ajouts au panier',nb('panier'),'panier',ent)}
${carte('Commandes / visites',x=>mesure(x,'commande')/(mesure(x,'visite')||1)*100,'',v=>v.toFixed(1)+' %')}</div>
<p><small>Chiffre d’affaires : montant des commandes validées sur le site, pas des paiements vérifiés.</small></p></div>
<div class="box"><h3>Évolution</h3><div class="ap-c">${Object.entries(M).map(([k,t])=>btn('met',t,met==k?'':'soft',k)).join('')}</div>
<div class="ap-g" style="gap:${pts.length>31?1:3}px">${pts.map(([k,v])=>`<button type="button" data-o="pt" data-v="${k} : ${fmt(v)}" aria-label="${k} : ${fmt(v)}" style="height:${v/max*100}%"></button>`).join('')}</div>
<p id="ad-pt" role="status">${pts.length?`Du ${pts[0][0]} au ${pts.at(-1)[0]}. Touche une barre pour voir sa valeur.`:'Aucune donnée sur cette période.'}</p></div>
<div class="box"><h3>Produits les plus consultés</h3>${top.map(([p,v])=>`<div class="ap-l"><span>${e(p)}</span><b>${v}</b></div><progress max="${top[0][1]}" value="${v}" style="width:100%;accent-color:var(--a)"></progress>`).join('')||'<p>Pas encore de données.</p>'}
<div class="ap-c">${btn('raz','Tout remettre à zéro','','all')}${btn('razu','Annuler la dernière remise à zéro','line')}${btn('razx','Tout restaurer','line')}${btn('maj','Actualiser','soft')}</div></div>
<div class="box"><h3>À vérifier</h3>${pb.join('')||'<p>Tout est en ordre.</p>'}</div>`}

function outils(){const cats=[...new Set(D.produits.map(p=>p.categorie))];
return `<div class="box"><h3>Prix et promos en une fois</h3><div class="ap-c"><select id="ad-cat"><option value="">Toutes les catégories</option>${cats.map(c=>`<option>${e(c)}</option>`).join('')}</select><input id="ad-pct" type="number" placeholder="Pourcentage, ex. 20"></div><div class="ap-c">${btn('promo','Mettre en promo (-%)')}${btn('prix','Ajuster le prix (+ ou -)','line')}${btn('fin','Terminer les promos','soft')}</div></div>
<div class="box"><h3>Prix rapides</h3>${D.produits.map((p,i)=>`<div class="ap-l"><span>${e(p.nom)}</span><input type="number" step="0.01" min="0" data-px="${i}" value="${+p.prix}" aria-label="Prix de ${e(p.nom)}"></div>`).join('')}</div>
<div class="box"><h3>Sauvegardes</h3><div class="ap-c">${btn('exp','Télécharger la boutique')}${btn('csv','Exporter les statistiques','line')}</div><p>Restaurer une sauvegarde</p><input type="file" id="ad-imp" accept=".json"><label><input type="checkbox" id="ad-moi" ${get('sc_moi',0)?'checked':''}> Ne pas compter mes visites sur cet appareil</label></div>`}

const dl=(nom,txt)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt]));a.download=nom;a.click()};
const arr=n=>Math.max(0,Math.round(n*100)/100);
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-o]');if(!b)return;const a=b.dataset.o,v=b.dataset.v;
if(a=='undo')return aller(H,R);if(a=='redo')return aller(R,H);
if(a=='pt'){$('#ad-pt').textContent=v;return}
if(a=='met')met=v;
if(a=='per'){per=+v;du=au=''}
if(a=='raz'){const s={...raz().at(-1)};(v=='all'?Object.keys(K):[v]).forEach(k=>s[k]=new Date().toISOString());set('sc_raz',[...raz(),s])}
if(a=='razu')set('sc_raz',raz().slice(0,-1));
if(a=='razx')set('sc_raz',[]);
if(a=='maj'){EV=null;etat=''}
if(a=='promo'||a=='prix'||a=='fin'){const n=+$('#ad-pct').value,c=$('#ad-cat').value;if(a!='fin'&&(!n||Math.abs(n)>=100&&(a=='promo'||n<0)))return alert('Indique un pourcentage entre 1 et 99.');
D.produits.filter(p=>!c||p.categorie==c).forEach(p=>{const base=+p.ancien>+p.prix?+p.ancien:+p.prix;
if(a=='fin'){p.prix=base;p.ancien=0}else if(a=='promo'){p.prix=arr(base*(1-Math.abs(n)/100));p.ancien=base}else p.prix=arr(p.prix*(1+n/100))});save()}
if(a=='exp')return dl('boutique-sauvegarde.json',JSON.stringify(D));
if(a=='csv')return dl('statistiques.csv','date;type;detail;montant\n'+liste().map(v=>[v.at,v.t,String(v.ref).replace(/[;\r\n"]/g,' ').replace(/^[=+\-@]/,"'$&"),v.val].join(';')).join('\n'));
render()});
addEventListener('input',ev=>{if(ev.target.closest?.('.ap'))ev.stopImmediatePropagation()},true);
addEventListener('change',ev=>{const t=ev.target;if(!t.closest?.('.ap'))return;ev.stopImmediatePropagation();
if(t.dataset.px){D.produits[t.dataset.px].prix=arr(+t.value||0);save()}
if(t.id=='ad-du'||t.id=='ad-au'){t.id=='ad-du'?du=t.value:au=t.value;per=-1;render()}
if(t.id=='ad-moi')set('sc_moi',t.checked?1:0);
if(t.id=='ad-imp'&&t.files[0])t.files[0].text().then(x=>{const j=JSON.parse(x);if(!Array.isArray(j.produits))throw 0;D={...D,...j};save();render()}).catch(()=>alert('Ce fichier n’est pas une sauvegarde valide.'));
if(t.id=='ad-q'&&t.value){const q=t.value,f=TABS.find(x=>x[1]==q);atab=f?f[0]:'produits';render();if(!f){const d=$$('.adm details').find(d=>d.textContent.includes(q));if(d){d.open=true;d.scrollIntoView({block:'center'})}}}},true);

TABS.push(['tdb','Tableau de bord',''],['outils','Outils','']);
const vieux={...GR};for(const k in GR)delete GR[k];Object.assign(GR,{'Pilotage':['tdb','outils']},vieux);atab='tdb';
const MES={tdb,outils},a0=admin;
admin=()=>{const moi=atab;if(MES[moi])atab='plan';const h=a0();atab=moi;
const t=document.createElement('template');t.innerHTML=h;const s=t.content.querySelector('.adm'),nav=s?.querySelector('.atabs');if(!nav)return h;
if(MES[moi])while(nav.nextSibling)nav.nextSibling.remove();
s.querySelector('.agr')?.remove();nav.outerHTML=navAdm();
if(MES[moi])s.insertAdjacentHTML('beforeend',`<div class="ap">${MES[moi]()}</div>`);
s.insertAdjacentHTML('beforeend',`<div class="ab ap">${btn('undo','↶ Annuler','line')}${btn('redo','↷ Rétablir','line')}<input id="ad-q" list="ad-l" placeholder="Chercher…" aria-label="Chercher un réglage ou un produit"><datalist id="ad-l">${[...TABS.map(x=>x[1]),...D.produits.map(p=>p.nom)].map(x=>`<option value="${e(x)}">`).join('')}</datalist></div>`);
return t.innerHTML};
render();
})();
