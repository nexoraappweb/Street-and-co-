
let fi=0;
const fan=()=>{const c=$$('.fc'),n=c.length;if(!n)return;const a=(fi%n+n)%n;c.forEach((el,k)=>{const d=(k-a+n)%n;el.dataset.p=d==0?'c':d==1?'r':d==n-1?'l':'h'});$$('.fnav i').forEach((d,k)=>d.classList.toggle('on',k==a))};
setInterval(()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches){fi++;fan()}},2800);
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fan]');if(b){fi+=+b.dataset.fan;fan()}});
let tx0=0;document.addEventListener('touchstart',ev=>tx0=ev.touches[0].clientX,{passive:true});
document.addEventListener('touchend',ev=>{const d=ev.changedTouches[0].clientX-tx0;if(ev.target.closest('.fan')&&Math.abs(d)>40){fi+=d<0?1:-1;fan()}});
const prodV=product;
product=function(i){
const h=prodV(i);if(!D.produits[i])return h;
const t=document.createElement('div');t.innerHTML=h;
const mm=a=>isV(a)?`<video src="${e(src(a))}" autoplay muted loop playsinline></video>`:`<img src="${e(src(a))}" alt="">`;
const vide='<div class="vide">Ta photo ici</div>',ex=k=>(D.extras[k]||[]).filter(a=>a.media),trois=k=>ex(k).length?ex(k):[{},{},{},{},{},{}];
t.querySelectorAll('.fiche>h2.u-t').forEach(n=>{if(/messages|commandes/i.test(n.textContent)){n.nextElementSibling.remove();n.remove()}});
const ms=trois('messages'),col=[0,1,2].map(c=>{let l=ms.filter((_,k)=>k%3==c);if(!l.length)l=ms;while(l.length<3)l=l.concat(l);const b=l.map(a=>`<div class="ms">${a.media?mm(a.media):vide}${a.texte?`<p>« ${e(a.texte)} »</p>`:''}</div>`).join('');return `<div><div>${b+b}</div></div>`}).join('');
const age=a=>{const m=String(a.media||'').match(/(?:idb:|\/sc-medias\/)[vi](\d{13})/);return m?Math.round((new Date().setHours(0,0,0,0)-new Date(+m[1]).setHours(0,0,0,0))/864e5):null};
let cl=trois('commandes');const ages=cl.map(age).filter(n=>n!==null),mini=ages.length?Math.min(...ages):null;
while(cl.length<4)cl=cl.concat(cl);
const cb=cl.map(a=>{const[n,p]=String(a.texte||'').split(/[→|,]/),g=age(a);return `<div class="cmd">${a.media?mm(a.media):vide}<div><b>${e(n||'')}</b>${p?`<br>→ ${e(p.trim())}`:''}${g===null?'':`<em>✓ Expédié ${g==0?'aujourd’hui':g==1?'hier':'il y a '+g+' jours'}</em>`}</div></div>`}).join('');
const sec2=t.querySelectorAll('section.fiche.u')[1];
sec2?.insertAdjacentHTML('afterbegin',`<div class="bx"><span class="tag">Messages clients</span><h2 class="u-t">Vos <em>messages</em></h2><p>Photos et messages envoyés par nos clients.</p><div class="mur">${col}</div></div>
<div class="bx"><span class="tag">En direct de l’entrepôt</span><h2 class="u-t">${mini>0?'Les dernières <em>commandes</em>':'Les commandes <em>du jour</em>'}</h2>${mini===0?`<b>${new Date().toLocaleDateString('fr',{weekday:'short',day:'numeric',month:'short'})}</b>`:''}<div class="dr" style="margin-top:10px"><div>${cb+cb}</div></div></div>`);
const stock=ex('stock'),fl=(stock.length?stock:D.produits.filter(y=>y.image).map(y=>({media:y.image,texte:y.nom}))).slice(0,6);
const nm=[...t.querySelectorAll('h2.u-t')].find(n=>n.textContent.includes('Notre marque'));
if(nm){if(nm.nextElementSibling?.classList.contains('u-h'))nm.nextElementSibling.remove();
const l=fl.length?fl:[{},{},{}];
nm.insertAdjacentHTML('afterend',`<div><div class="fan">${l.map(a=>`<div class="fc">${a.media?mm(a.media):vide}<b>${e(a.texte||'')}</b></div>`).join('')}</div><div class="fnav"><button data-fan="-1" aria-label="Précédent">‹</button><span>${l.map(()=>'<i></i>').join('')}</span><button data-fan="1" aria-label="Suivant">›</button></div></div>`)}
if(stock.length){const s=stock.concat(stock,stock).map(a=>`<div class="cmd">${mm(a.media)}<div><b>${e(a.texte)}</b></div></div>`).join('');t.querySelector('[data-goto]')?.parentElement.insertAdjacentHTML('afterend',`<div class="dr"><div>${s+s}</div></div>`)}
const faq=D.faq.filter(f=>f.reponse&&f.reponse!='À compléter.'),conf=[...t.querySelectorAll('h2.u-t')].find(n=>n.textContent.includes('confiance'));
if(faq.length)conf?.insertAdjacentHTML('beforebegin',`<h2 class="u-t">Questions <em>fréquentes</em></h2><div>${faq.map(f=>`<details class="ac"><summary>${e(f.question)}</summary><div>${mise(f.reponse)}</div></details>`).join('')}</div>`);
const mq=D.marques.map(m=>`<span>${e(m.nom)}</span>`).join('');
if(mq)t.querySelector('#videos')?.insertAdjacentHTML('afterend',`<div class="dr pil"><div>${mq.repeat(8)}</div></div>`);
return t.innerHTML};
const drawV=draw;
draw=function(){drawV();const r=$('.u~#videos .row');if(r)r.outerHTML=`<div class="dr"><div>${r.innerHTML.repeat(2)}</div></div>`;fan()};
const adminV=admin;
admin=function(){const h=adminV();return atab!='fiche'?h:h.replace('<h3>Messages clients</h3>',()=>`<h3>Photos du stock (éventail animé)</h3>${xtra('stock')}<p>Ouvre chaque photo ajoutée pour remplir ses champs (produit, pays, date…).</p><h3>Messages clients</h3>`)};
render();
