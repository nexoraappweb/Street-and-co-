
{let coeurs=[];try{coeurs=JSON.parse(localStorage.getItem('dk_coeurs'))||[]}catch{}
function deck(){const s=$('#app>#affiche');if(!s||s.querySelector('.dk'))return;
const l=D.produits.map((p,i)=>[p,i]).filter(([p])=>p.alaffiche).reverse().slice(0,8);if(!l.length)return;
s.innerHTML=`<h2>${br(D.titres.affiche=='Nos coups de cœur'?'On a craqué':D.titres.affiche)}</h2><p class="dk-s">Glisse à droite si toi aussi, à gauche pour voir la suite.</p><div class="dk">${l.map(([p,i])=>`<div class="dk-c" data-i="${i}"><div class="dk-p">${p.image?media(p.image,p.nom):''}</div><b>${e(p.nom)}</b><div><span>${eur(p.prix)}</span>${+p.ancien>+p.prix?`<s>${eur(p.ancien)}</s>`:''}</div><i class="dk-oui">J’adore</i><i class="dk-non">Suivant</i></div>`).reverse().join('')}</div><div class="dk-b"><button type="button" data-k="-1" aria-label="Passer">✕</button><button type="button" class="dk-v" data-k="0">Voir l’article</button><button type="button" class="dk-h" data-k="1" aria-label="J’adore">♥</button></div><div class="dk-tray"></div>`;
const dk=s.querySelector('.dk'),barre=s.querySelector('.dk-b'),haut=()=>dk.lastElementChild;let pris=false,x0=null,dx=0;
const tray=()=>{const c=D.produits.map((p,i)=>[p,i]).filter(([p])=>coeurs.includes(p.nom));s.querySelector('.dk-tray').innerHTML=c.length?`<p>Ta sélection (${c.length})</p>${c.map(([p,i])=>`<a href="#produit-${i}" aria-label="${e(p.nom)}">${p.image?media(p.image):'♥'}</a>`).join('')}`:''};
const pose=(c,d)=>{c.style.transform=d?`translateX(${d}px) rotate(${d/16}deg)`:'';c.style.setProperty('--oui',Math.max(0,d/70));c.style.setProperty('--non',Math.max(0,-d/70))};
const ouvrir=()=>{location.hash='produit-'+haut().dataset.i};
function lancer(v){if(pris)return;pris=true;const c=haut();dk.classList.remove('hint');
if(v>0){const n=D.produits[c.dataset.i].nom;if(!coeurs.includes(n))coeurs.push(n);try{localStorage.setItem('dk_coeurs',JSON.stringify(coeurs))}catch{}tray();
for(let k=0;k<10;k++){const h=document.createElement('i');h.className='dk-fx';h.textContent='♥';h.style.setProperty('--x',Math.random()*260-130+'px');h.style.setProperty('--y',-40-Math.random()*220+'px');barre.append(h);setTimeout(()=>h.remove(),900)}}
pose(c,v*dk.offsetWidth*1.5);setTimeout(()=>{dk.prepend(c);pose(c,0);pris=false},350)}
dk.onpointerdown=ev=>{if(pris)return;x0=ev.clientX;dx=0;dk.classList.remove('hint');haut().style.transition='none';dk.setPointerCapture(ev.pointerId)};
dk.onpointermove=ev=>{if(x0===null)return;dx=ev.clientX-x0;pose(haut(),dx)};
const fin=annule=>{if(x0===null)return;x0=null;haut().style.transition='';if(!annule&&Math.abs(dx)>70)lancer(Math.sign(dx));else pose(haut(),0)};
dk.onpointerup=()=>fin(false);dk.onpointercancel=()=>fin(true);
dk.onclick=()=>{if(Math.abs(dx)<6)ouvrir()};
barre.onclick=ev=>{const b=ev.target.closest('button');if(b)+b.dataset.k?lancer(+b.dataset.k):ouvrir()};
tray();new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){dk.classList.add('hint');o.disconnect()}},{threshold:.6}).observe(dk)}
const d0=draw;draw=function(){d0();deck()};render()}
