
{let fm='',fp=false,page0='';
const f0=filtrer;filtrer=function(){f0();let n=0;$$('.plist .card').forEach(c=>{const p=D.produits[c.hash.slice(9)];if((fm&&p.marque!=fm)||(fp&&!(+p.ancien>+p.prix)))c.hidden=true;if(!c.hidden)n++});const nb=$('#nb'),v=$('#vide');if(nb)nb.textContent=n+' article'+(n>1?'s':'');if(v)v.hidden=n>0};
function filtres(){const g=$('.plist');if(!g||$('.fm'))return;if(page0!=location.hash){page0=location.hash;fm='';fp=false}
const m=[...new Set([...g.querySelectorAll('.card')].map(c=>D.produits[c.hash.slice(9)].marque).filter(Boolean))],d=document.createElement('div');d.className='fm';
d.innerHTML='<button type="button" data-promo>En promo</button>'+m.map(x=>`<button type="button" data-mq="${e(x)}">${e(x)}</button>`).join('');
const etat=()=>[...d.children].forEach(b=>b.classList.toggle('on',b.dataset.mq===undefined?fp:b.dataset.mq==fm));
d.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.mq===undefined)fp=!fp;else fm=fm==b.dataset.mq?'':b.dataset.mq;etat();filtrer()};
g.before(d);etat();filtrer()}
function raccourcis(){const a=$('#app'),ban=a.querySelector(':scope>#bannieres');if(!['','#accueil'].includes(location.hash)||!ban||a.querySelector(':scope>.nav-r'))return;
const n=document.createElement('nav'),h=()=>$('#head').offsetHeight;n.className='nav-r';
n.innerHTML=[['collections','Collections'],['meilleures','Best-sellers'],['affiche','Coups de cœur'],['tenue','Ta tenue'],['avis','Avis'],['questions','FAQ']].filter(([k])=>a.querySelector(':scope>#'+k)).map(([k,t])=>`<button type="button" data-vers="${k}">${t}</button>`).join('');
n.style.top=h()+'px';n.onclick=ev=>{const s=$('#app>#'+ev.target.dataset.vers);if(s)window.scrollTo({top:s.getBoundingClientRect().top+scrollY-h()-n.offsetHeight,behavior:'smooth'})};ban.after(n)}
const d0=draw;draw=function(){if(D.rangement!==5&&typeof ranger=='function'){D.ordre=ranger(D.ordre);D.rangement=5}d0();queueMicrotask(()=>{raccourcis();filtres()})};if(D.rangement!==5&&typeof ranger=='function'){D.ordre=ranger(D.ordre);D.rangement=5}render()}
