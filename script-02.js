
DEF.cases={};D.cases||={};
let fcat='',fq='',fh='';
function liste(k){
const l=D.produits.filter(p=>k=='tout'||[p.categorie,p.categorie+' '+p.marque,p.marque].map(slug).includes(k));
if(sort)l.sort((a,b)=>(a.prix-b.prix)*sort);
const puces=k=='tout'?`<div class="puces">${['',...new Set(D.produits.map(p=>p.categorie))].map(c=>`<button data-cat="${c&&slug(c)}">${e(c||'Tout')}</button>`).join('')}</div>`:'';
return `<section><h2>${k=='tout'?'Tous nos <span class="br">produits</span>':e(k.replace(/-/g,' '))}</h2><input id="pq" type="search" placeholder="Rechercher un produit…" aria-label="Rechercher un produit" value="${e(fq)}">${puces}<div class="bar"><b id="nb"></b><select id="tri" aria-label="Trier">${[['','Trier'],[1,'Prix croissant'],[-1,'Prix décroissant']].map(([v,t])=>`<option value="${v}" ${sort==v?'selected':''}>${t}</option>`).join('')}</select></div><div class="plist">${l.map(card).join('')}</div><p class="center" id="vide" hidden>Aucun produit trouvé. Essaie un autre mot.</p></section>`}
function filtrer(){let n=0;
$$('.plist .card').forEach(c=>{const p=D.produits[c.hash.slice(9)];c.hidden=!!(fcat&&slug(p.categorie)!=fcat)||!slug(p.nom+' '+p.marque+' '+p.categorie).includes(slug(fq.trim()));if(!c.hidden)n++});
$('#nb').textContent=n+' produit'+(n>1?'s':'');$('#vide').hidden=n>0;
$$('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat==fcat))}
document.addEventListener('input',ev=>{if(ev.target.id=='pq'){fq=ev.target.value;filtrer()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cat]');if(b){fcat=b.dataset.cat;filtrer()}});

/* Cases des marques */
const page0=page;
page=function(h){
const m=D.menu.find(m=>'c-'+slug(m.nom)==h);
if(m&&m.sous.length)return `<section class="center"><h2 class="br">${e(m.nom)}</h2><p>${e(D.textes.choisis)}</p><br><div class="grid two">${m.sous.map(b=>{const s=slug(m.nom+' '+b);return `<a class="brand" href="#c-${s}">${pic(D.cases[s]||D.marques.find(x=>x.nom==b)?.image||D.produits.find(x=>x.marque==b&&x.categorie==m.nom&&x.image)?.image,b)}<span class="br">${e(b)}</span></a>`}).join('')}</div><a class="btn" href="#c-tout">Tout voir</a></section>`;
return h.startsWith('c-')?liste(h.slice(2)):page0(h)};
const admin0=admin;
admin=function(){let h=admin0();
if(atab=='marques')h=h.replace('<div class="box">',()=>'<div class="box"><h4>Ajouter une case « Choisis ta marque »</h4><label>Section<select id="am-c">'+D.menu.map((m,i)=>`<option value="${i}">${e(m.nom)}</option>`).join('')+'<option value="-1">+ Nouvelle section</option></select></label><input id="am-n" placeholder="Nom de la nouvelle section (si « + Nouvelle section »)"><input id="am-m" placeholder="Nom de la marque"><button type="button" class="wide" data-addm>+ Ajouter la case</button><p id="am-r" role="status"></p><h4>Images des cases « Choisis ta marque »</h4>'+D.menu.flatMap(m=>m.sous.map(b=>{const s=slug(m.nom+' '+b);return `<details><summary>${e(m.nom)} : ${e(b)}</summary>${field(D.cases[s]||'','cases.'+s,'image')}</details>`})).join(''));
return h};

const draw0=draw;
draw=function(){
if(location.hash!=fh){fh=location.hash;fcat=fq=''}
draw0();
const ex=k=>(D.extras[k]||[]).filter(x=>x.media);
ex('bannieres').forEach(x=>$('#bannieres')?.insertAdjacentHTML('beforeend',`<div class="slide"><div class="bgm">${media(x.media)}</div></div>`));
const r=$('#avis .row');
if(r){const n=r.children.length;
if(n){const t=Math.ceil(4/n),c=r.innerHTML.repeat(t);r.className='marq';r.innerHTML=`<div style="animation-duration:${n*t*3}s">${c+c}</div>`}}
$$('.slide').forEach(s=>{const b=s.querySelector(':scope>.bgm');if(!b)return;s.classList.add('vis');const rest=[...s.children].filter(c=>c!==b);if(rest.length){const o=document.createElement('div');o.className='over';o.append(...rest);s.append(o)}});
if($('.plist'))filtrer()};
document.addEventListener('click',ev=>{
if(ev.target.closest('#zoom')){if(ev.target.tagName!='VIDEO')$('#zoom').remove();return}
const m=ev.target.closest('.marq .pic')?.querySelector('img,video,h3');if(!m)return;
const z=document.createElement('div'),c=m.cloneNode(),x=document.createElement('button');z.id='zoom';c.removeAttribute('style');c.removeAttribute('data-m');c.controls=true;x.textContent='✕';x.setAttribute('aria-label','Fermer');z.append(c,x);document.body.append(z)});
addEventListener('hashchange',()=>$('#zoom')?.remove());
L.fournisseur='Lien fournisseur';
[...DEF.produits,...D.produits,NEW.produits].forEach(p=>p.fournisseur??='');
const field0=field;
field=function(v,p,k,flat){const h=field0(v,p,k,flat);return k=='fournisseur'?h.replace('type=','inputmode=url type=')+`<button class='line' data-four='${p}'>Ouvrir le fournisseur</button>`:h};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-four]');if(!b)return;const[o,k]=at(b.dataset.four);let u=(o[k]||'').trim();if(!u){b.textContent='Ajoute d’abord un lien';return}const l=u.toLowerCase();if(!l.startsWith('http://')&&!l.startsWith('https://'))u='https://'+u;window.open(u,'_blank','noopener')});
render();
