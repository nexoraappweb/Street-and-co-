
D.general.fondTenue??='#161010';
L.fondTenue='Couleur de fond « Crée ta tenue »';
const teinte=()=>{const c=D.general.fondTenue||'#161010',n=parseInt(c.slice(1),16),r=document.documentElement.style;r.setProperty('--t',c);r.setProperty('--tt',(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150?'#111111':'#ffffff')};
const dessinT=draw;draw=function(){dessinT();teinte()};
const CSS_LUS={};
const texteCss=h=>CSS_LUS[h]||=window.CSS_TXT?Promise.resolve(CSS_TXT[h]):fetch(h).then(r=>r.ok?r.text():'').catch(()=>'');
customElements.define('ma-avis',class extends HTMLElement{
connectedCallback(){if(this.shadowRoot)return;
const t=document.createElement('template');t.innerHTML=page('accueil');const sec=t.content.querySelector('#avis');if(!sec)return;
sec.classList.add('in');window.habillerAmb?.(sec);
{const h=sec.querySelector('h2'),m=h?.textContent.trim().match(/^(.*?ambassadeurs?)\s+(.+)$/i);if(m)h.innerHTML=`<span class="amb-1">${e(m[1])}</span><span class="amb-2">${e(m[2])}</span>`}
if(!sec.querySelector('.amb'))sec.querySelector('h2')?.insertAdjacentHTML('afterend',`<div class="av5" role="img" aria-label="5 étoiles">${[0,1,2,3,4].map(i=>`<i style="animation-delay:${i*.12}s">★</i>`).join('')}</div>`);
const r=sec.querySelector('.row');if(r&&r.children.length){const c=r.innerHTML.repeat(Math.ceil(4/r.children.length));r.className='marq';r.innerHTML=`<div style="animation-duration:12s">${c+c}</div>`}
sec.querySelectorAll('.marq .pic').forEach(p=>p.insertAdjacentHTML('beforeend','<button class="loupe" aria-label="Agrandir">⤢</button>'));
const feuilles=[...document.querySelectorAll('style,link[href*="style-"][href*=".css"]')].map(x=>x.tagName=='STYLE'?x.textContent:texteCss(x.getAttribute('href'))),clair=document.body.classList.contains('clair'),R=this.attachShadow({mode:'open'});
R.innerHTML=`<style></style><style>
:host{display:block;font-family:${getComputedStyle(document.body).fontFamily}}
.acc-app>#avis{background:linear-gradient(170deg,#240606,#090303 60%,#1c0505)!important;color:#fff!important;text-align:left;padding:34px 16px!important;overflow:hidden;opacity:1!important;transform:none!important}
.acc-app #avis .av5{color:#ffb400!important;justify-content:flex-start}
.acc-app #avis h2 .amb-1{display:block;font-size:.56em;letter-spacing:.16em;opacity:.75}
</style><div class="acc-app"></div>`;
R.querySelector('.acc-app').append(document.importNode(sec,true));
this.style.visibility='hidden';
Promise.all(feuilles).then(t=>{R.querySelector('style').textContent=t.join('\n').replaceAll('body.acc','').replaceAll('body.clair',clair?'':'body.clair').replaceAll('#app','.acc-app');this.style.visibility='';vitesse()});
const vitesse=()=>requestAnimationFrame(()=>R.querySelectorAll('.marq>div').forEach(d=>{if(d.scrollWidth)d.style.animationDuration=d.scrollWidth/2/235+'s'}));
R.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})});
R.addEventListener('click',ev=>{const o=ev.target.closest('dialog');if(o){o.remove();return}
const m=ev.target.closest('.marq .pic')?.querySelector('img,video');if(!m)return;const z=document.createElement('dialog'),c=m.cloneNode();c.style.cssText='max-width:92vw;max-height:82vh';z.style.cssText='border:0;background:none;padding:0;margin:auto';z.append(c);R.append(z);z.showModal()})}});
render();
