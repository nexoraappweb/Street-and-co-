
/* Rangement de l'accueil (rien n'est supprimé) + page et menu « Nos marques » */
const ORDRE=['bannieres','collections','meilleures','affiche','tenue','marques','videos','avis','saisons','histoire','manifeste','membre','questions','newsletter'];
const ranger=o=>[...ORDRE,...o.filter(k=>!ORDRE.includes(k))];
DEF.ordre=ranger(DEF.ordre);
if(D.rangement!==5){D.ordre=ranger(D.ordre);D.rangement=5}
if(D.titres.affiche=='À l’affiche')D.titres.affiche='Nos coups de cœur';
const toutesMarques=()=>[...new Map([...D.marques.map(m=>m.nom),...D.produits.map(p=>p.marque)].filter(Boolean).map(n=>[slug(n),n])).values()].sort((a,b)=>a.localeCompare(b,'fr'));
const pageAvant=page;
page=function(h){
if(h!='nos-marques')return pageAvant(h);
const l=toutesMarques().map(n=>({n,p:D.produits.filter(p=>slug(p.marque)==slug(n)),img:D.marques.find(m=>slug(m.nom)==slug(n))?.image}));
return `<section class="nm"><h2>${br(tf('Nos marques'))}</h2><input id="nm-q" type="search" placeholder="Rechercher une marque ou un modèle…" aria-label="Rechercher une marque ou un modèle"><p id="nm-vide" class="center" hidden>Aucun résultat</p><div class="nm-chips">${l.map((m,i)=>`<button data-nm="${i}">${e(m.n)}</button>`).join('')}</div>${l.map((m,i)=>`<article class="nm-b" id="nm-${i}"><a class="nm-t" href="#c-${slug(m.n)}">${m.img?media(m.img,m.n):''}<span><b>${e(m.n)}</b><small>${m.p.length} modèle${m.p.length>1?'s':''}</small></span><u>Tout voir ›</u></a>${m.p.length?`<div class="nm-r">${m.p.map(p=>`<a href="#produit-${D.produits.indexOf(p)}"><div class="nm-i">${p.image?media(p.image,p.nom):''}</div><b>${e(p.nom)}</b><span>${eur(p.prix)}</span></a>`).join('')}</div>`:'<small>Bientôt disponible</small>'}</article>`).join('')}<div class="center"><a class="btn" href="#c-tout">Voir tout le catalogue</a></div></section>`};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-nm]');if(b)$('#nm-'+b.dataset.nm)?.scrollIntoView({behavior:'smooth'})});
document.addEventListener('input',ev=>{if(ev.target.id!='nm-q')return;
const q=slug(ev.target.value.trim());let n=0;
$$('.nm-b').forEach(b=>{const marque=slug(b.querySelector('.nm-t b').textContent).includes(q);let m=0;
b.querySelectorAll('.nm-r>a').forEach(l=>{const ok=marque||slug(l.querySelector('b').textContent).includes(q);l.hidden=!ok;if(ok)m++});
const voir=marque||m>0;b.hidden=!voir;$(`[data-nm="${b.id.slice(3)}"]`).hidden=!voir;if(voir)n++});
$('#nm-vide').hidden=n>0});
const liens=c=>toutesMarques().map(n=>`<a class="${c}" href="#c-${slug(n)}">${c?`<b>${e(n)}</b>›`:e(n)}</a>`).join('');
const menuAvant=drawer;
drawer=function(mode){menuAvant(mode);if(mode!='menu')return;
$('#side hr')?.insertAdjacentHTML('beforebegin',`<details class="nm-d"><summary class="mi"><b>${e(tf('Nos marques'))}</b>⌄</summary>${liens('mi')}<a class="mi" href="#nos-marques"><b>Voir toutes les marques</b>›</a></details>`)};
const dessinAvant=draw;
draw=function(){dessinAvant();
document.body.classList.toggle('acc',['','#accueil'].includes(location.hash));
$('#head nav a[href="#suivi"]')?.insertAdjacentHTML('beforebegin',`<div class="dd"><a href="#nos-marques">${e(tf('Nos marques'))}</a><div>${liens('')}</div></div>`)};
render();
