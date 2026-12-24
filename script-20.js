
/* ===== Best-sellers, étoiles des avis, vitesse du bandeau ===== */
(()=>{
function vitrine(){
const s=$('#app>#meilleures'),row=s?.querySelector('.row');if(!row||s.querySelector('.bs-all'))return;
const liste=[];
row.querySelectorAll('a.card').forEach((c,i)=>{const p=D.produits[c.getAttribute('href').split('-').pop()];if(!p)return;liste.push(p);
const promo=+p.ancien>+p.prix,code=typeof codeActif=='function'&&codeActif(),t=String(p.tailles||'').split(',').map(x=>x.trim()).filter(Boolean),desc=/^Décrivez/.test(p.description)?'':p.description,plus=[...c.children].filter(x=>!x.matches('.pic,.promo,h3,small,p'));
c.className='bs';c.style.setProperty('--i',i);
c.innerHTML=`<span class="bs-b">${promo?'-'+Math.round(100-p.prix/p.ancien*100)+' %':'★ Best-seller'}</span>${pic(p.image,p.nom,'',p.image2)}<span class="bs-m">${e(p.marque)}</span><h3>${e(p.nom)}</h3>${desc?`<p class="bs-d">${e(desc)}</p>`:''}<div class="bs-p"><div>${promo?`<s>${eur(p.ancien)}</s>`:''}<strong>${eur(p.prix)}</strong>${code?`<em>${eur(p.prix*(1-D.panier.remisePourcent/100))} avec ${e(D.panier.code)}</em>`:''}</div><i class="bs-go">→</i></div>${t.length?`<div class="bs-t"><span>Tailles</span><b>${e(t.length>1?t[0]+' à '+t.at(-1):t[0])}</b></div>`:''}`;
c.append(...plus)});
const photos=liste.filter(p=>p.image).slice(0,3);
if(photos.length>1)row.insertAdjacentHTML('beforebegin',`<div class="bs-hero"><span class="bs-tag">★ Best-sellers</span>${photos.map(p=>pic(p.image,p.nom)).join('')}<span class="bs-stamp">TOP ${liste.length}<br>du moment</span></div>`);
s.insertAdjacentHTML('beforeend','<a class="bs-all" href="#c-tout"><span>Tout voir la collection</span><i>→</i></a>');
const centre=()=>{const m=row.getBoundingClientRect(),x=m.left+m.width/2;let mieux,d=1e9;row.querySelectorAll('.bs').forEach(c=>{const r=c.getBoundingClientRect(),k=Math.abs(r.left+r.width/2-x);if(k<d){d=k;mieux=c}c.classList.remove('on')});mieux?.classList.add('on')};
row.addEventListener('scroll',centre,{passive:true});requestAnimationFrame(centre)}
function avis(){
const a=$('#app #avis');
if(a&&!a.querySelector('.av5,:scope>p>.st'))a.querySelector('h2')?.insertAdjacentHTML('afterend',`<div class="av5" role="img" aria-label="5 étoiles">${[0,1,2,3,4].map(i=>`<i style="animation-delay:${i*.12}s">★</i>`).join('')}</div>`);
/* vidéo de référence : environ 96 px/s ; ici 86 px/s */
requestAnimationFrame(()=>$$('#avis .marq>div').forEach(d=>{if(d.scrollWidth)d.style.animationDuration=d.scrollWidth/2/235+'s'}))}
const dr=draw;draw=function(){dr();vitrine();avis()};
render();
})();
