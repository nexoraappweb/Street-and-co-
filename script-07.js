
{let ed=null,tri=null,plein=true,filtre='';
const imgs=p=>[p.image,p.image2,...(p.photos||[])].filter(Boolean);
const poser=(p,l)=>{p.image=l[0]||'';p.image2=l[1]||'';p.photos=l.slice(2)};
const uniq=l=>[...new Set(l.filter(Boolean))].sort();
const b=(a,t,v='',c='soft')=>`<button type="button" class="${c}" data-pe="${a}" data-v="${e(v)}">${t}</button>`;
const chips=(k,l,cur)=>`<div class="pe-c">${l.map(v=>b(k,e(v),v,v==cur?'k':'soft')).join('')}</div>`;
const liste=()=>`<input id="pe-q" placeholder="Chercher un produit ou une marque" value="${e(filtre)}">${b('new','+ Nouveau produit','','k')}${D.produits.map((p,i)=>`<button type="button" class="pe-row" data-pe="open" data-v="${i}" data-q="${e((p.nom+' '+p.marque).toLowerCase())}">${p.image?media(p.image):'📷'}<span><b>${e(p.nom)}</b><br><small>${e(p.marque)} · ${eur(p.prix)}${p.image?'':' · sans photo'}</small></span></button>`).reverse().join('')}`;
function fiche(p){const l=imgs(p),path='produits.'+ed+'.',inp=(k,t,type='text')=>`<label>${t}<input data-p="${path+k}" type="${type}" ${type=='number'?'step="any" inputmode="decimal"':''} value="${e(p[k]===0||p[k]=='Nouveau produit'?'':p[k])}"></label>`;
const autres=Object.entries(p).filter(([k])=>!/^(nom|marque|categorie|prix|ancien|tailles|description|image2?|photos|bestseller|alaffiche)$/.test(k)).map(([k,v])=>field(v,path+k,k)).join('');
return `${b('back','← Tous les produits')}
<h4>1. Photos (${l.length})</h4><div class="pe-c">${b('fit','Photo entière','0',plein?'soft':'k')}${b('fit','Remplir le carré','1',plein?'k':'soft')}</div>
<label class="btn k">+ Ajouter des photos<input type="file" hidden multiple accept="image/*,video/*" data-pf></label>
${l.length>1?b('tri',tri?'Valider cet ordre':'Changer l’ordre'):''}${tri?'<p>Touche les photos dans l’ordre voulu. La 1re est la photo principale.</p>':''}
<div class="pe-g">${l.map((u,i)=>{const n=tri?tri.indexOf(i)+1:i+1;return `<div data-pe="pick" data-v="${i}">${media(u)}${n?`<b>${n}</b>`:''}${tri?'':b('del','✕',i)}</div>`}).join('')}</div>
<h4>2. Marque</h4>${chips('marque',uniq([...D.marques.map(m=>m.nom),...D.produits.map(x=>x.marque)]),p.marque)}<input id="pe-m" placeholder="Nouvelle marque, puis Entrée" enterkeyhint="done">
<h4>3. Catégorie</h4>${chips('categorie',uniq([...D.menu.map(m=>m.nom),...D.produits.map(x=>x.categorie)]),p.categorie)}
<h4>4. Infos</h4>${inp('nom','Nom')}${inp('prix','Prix (€)','number')}${inp('ancien','Ancien prix, si promo (€)','number')}
<div class="pe-c">${b('tailles','36 à 45','36,37,38,39,40,41,42,43,44,45')}${b('tailles','XS à XXL','XS,S,M,L,XL,XXL')}${b('tailles','Taille unique','Unique')}</div>${inp('tailles','Tailles')}
<label>Description<textarea data-p="${path}description">${e(p.description)}</textarea></label>
${['bestseller','alaffiche'].map((k,i)=>`<label><input type="checkbox" data-p="${path+k}" ${p[k]?'checked':''}> ${['Best-seller','À l’affiche'][i]}</label>`).join(' ')}
${autres?`<details><summary>Autres réglages</summary>${autres}</details>`:''}
${b('new','Terminé, créer le suivant','','k wide')}${b('dup','Dupliquer (autre couleur)')}${b('sup','Supprimer ce produit')}`}
const avant=admin;admin=function(){const h=avant();if(atab!='produits')return h;
const t=document.createElement('template');t.innerHTML=h;const x=t.content.querySelector('.adm .box');if(!x)return h;
if(!D.produits[ed])ed=null;
x.innerHTML=`<p role="status">${e(msg||'✓ Enregistrement automatique')}</p><div class="pe">${ed===null?liste():fiche(D.produits[ed])}</div>`;return t.innerHTML};
const finir=()=>{save();render()};
document.addEventListener('click',ev=>{
const code=ev.target.closest('#bannieres .bf h3:first-of-type');
if(code&&D.panier.code&&code.textContent.includes(D.panier.code)){navigator.clipboard?.writeText(D.panier.code);const o=code.textContent;code.textContent='Code copié ✓';setTimeout(()=>code.textContent=o,1500);return}
const t=ev.target.closest('[data-pe]');if(!t)return;const a=t.dataset.pe,v=t.dataset.v,p=D.produits[ed];
if(a=='open'||a=='back'){ed=a=='open'?+v:null;tri=null;render();scrollTo(0,0);return}
if(a=='new'){const m=p||D.produits.at(-1)||{};D.produits.push({...P('Nouveau produit',m.marque||'',0,0,m.categorie||'Chaussures',m.tailles||''),description:'',photos:[]});ed=D.produits.length-1;tri=null;finir();scrollTo(0,0);return}
if(!p)return;
if(a=='fit'){plein=v=='1';render()}
else if(a=='tri'){if(tri){const l=imgs(p);poser(p,[...tri,...l.keys()].filter((x,i,s)=>s.indexOf(x)==i).map(i=>l[i]));tri=null;finir()}else{tri=[];render()}}
else if(a=='pick'){if(tri&&!tri.includes(+v)){tri.push(+v);render()}}
else if(a=='del'){const l=imgs(p);l.splice(+v,1);poser(p,l);finir()}
else if(a=='dup'){const c=structuredClone(p);poser(c,[]);c.nom+=' (copie)';D.produits.push(c);ed=D.produits.length-1;finir();scrollTo(0,0)}
else if(a=='sup'){if(t.textContent!='Confirmer ?'){t.textContent='Confirmer ?';return}D.produits.splice(ed,1);ed=null;finir()}
else{p[a]=v;finir()}});
/* Recadre chaque photo en carré 1200×1200, fond repris du coin de l'image */
async function cadrer(f){if(!f.type.startsWith('image')||f.type=='image/gif')return f;
try{const m=await createImageBitmap(f),c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=1200;
g.drawImage(m,0,0,2,2,0,0,1200,1200);const [r,v,bl,al]=g.getImageData(600,600,1,1).data;g.fillStyle=al<250?'#fff':`rgb(${r},${v},${bl})`;g.fillRect(0,0,1200,1200);
const k=plein?Math.max(1200/m.width,1200/m.height):Math.min(1120/m.width,1120/m.height),w=m.width*k,h=m.height*k;g.drawImage(m,(1200-w)/2,(1200-h)/2,w,h);
return new File([await new Promise(o=>c.toBlob(o,'image/jpeg',.9))],'p.jpg',{type:'image/jpeg'})}catch{return f}}
document.addEventListener('change',async ev=>{const t=ev.target,p=D.produits[ed];if(!p)return;
if(t.id=='pe-m'&&t.value.trim()){p.marque=t.value.trim();finir()}
if(!t.matches('[data-pf]'))return;msg='';const l=imgs(p);let err='';
for(const f of [...t.files]){const id=await store(await cadrer(f));err=err||msg;if(id)l.push(id)}
poser(p,l);save();msg=msg||err;tri=null;render()});
document.addEventListener('input',ev=>{if(ev.target.id!='pe-q')return;filtre=ev.target.value;$$('.pe-row').forEach(n=>n.style.display=n.dataset.q.includes(filtre.toLowerCase())?'':'none')});
render()}
