
(()=>{
const app=$('#app');
const css=`
.box{position:relative;border-radius:24px!important;padding:20px 10px 14px!important;background:linear-gradient(170deg,#270A0A,#080303)!important;border:1px solid #5a1516!important;text-align:center}
h2.t{font-size:27px!important;margin:0!important}
h2.t::after{content:'';display:block;width:0;height:3px;margin:10px auto;background:linear-gradient(90deg,transparent,#CA0808,#fff,#CA0808,transparent) 0 0/200% 100%;transition:width 1s .3s;animation:oh-glisse 2.5s linear infinite}
.oh-vu h2.t{animation:oh-titre .8s cubic-bezier(.2,1.4,.4,1) both}.oh-vu h2.t::after{width:75%}
.sm,.oh-txt{font-size:13px!important;line-height:1.55;max-width:34ch;margin:0 auto 10px!important;color:#eadada!important}
.oh-vu .sm,.oh-vu .oh-txt{animation:oh-monte .7s .2s both}
.oh-note{margin:12px 0 0;font-size:11px;color:#C9B3B3}
.ecran{border-radius:22px!important}
.cols{height:440px!important;gap:8px!important;padding:0 6px}.cols:active .col{animation-play-state:paused}
.col:nth-child(2){animation-direction:reverse}
.msg{height:200px!important;margin-bottom:9px!important;border-radius:14px!important;border:1px solid #fff3;box-shadow:0 8px 18px #0009;rotate:-1.2deg}
.col:nth-child(2) .msg{rotate:1.2deg}
.msg::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 42%,#ffffff38 50%,transparent 58%);translate:-100% 0;animation:oh-reflet 4.5s ease-in-out infinite}
.col:nth-child(2) .msg::after{animation-delay:1.5s}.col:nth-child(3) .msg::after{animation-delay:3s}
.cap{margin:5px;border-radius:12px 12px 12px 3px;padding:7px 9px!important;background:linear-gradient(120deg,#CA0808ee,#4a0808ee)!important;font-size:11px!important;text-align:left}
.msg .ph,.im .ph{background:linear-gradient(110deg,#160606 35%,#3a1011 50%,#160606 65%) 0 0/250% 100%!important;animation:oh-glisse 2.4s linear infinite}
.row{padding:8px 4px 14px!important;gap:14px!important;text-align:left}
.col2{position:relative;width:210px!important;border-radius:18px!important;border:1px solid #5a1516!important;box-shadow:0 10px 22px #ca080840}
.col2 .im{height:260px!important;overflow:hidden;border-radius:18px 18px 0 0!important}
.col2 img,.col2 video{animation:oh-zoom 8s ease-in-out infinite alternate}
.col2::before{content:'';position:absolute;z-index:4;left:10px;right:10px;top:12px;height:2px;background:#ff4545;box-shadow:0 0 14px 4px #ff2b2b88;pointer-events:none;animation:oh-scan 3s ease-in-out infinite}
.col2 p{margin:0;padding:12px!important;font-size:12px!important;line-height:1.7;background:#fff!important;color:#160606!important}
.col2 p b{color:#CA0808!important;font-size:13px}
.oh-vu .col2{animation:oh-carte .7s both}.oh-vu .col2:nth-child(2){animation-delay:.12s}.oh-vu .col2:nth-child(3){animation-delay:.24s}
.pill,.stat:first-child{animation:oh-pouls 2s infinite}
.stat{padding:14px 8px!important;border-radius:16px!important;font-size:11px!important;font-weight:700;text-align:center}
.stat b{font-size:30px!important;font-variant-numeric:tabular-nums}
@keyframes oh-glisse{to{background-position:-200% 0}}
@keyframes oh-titre{from{opacity:0;scale:.7}}
@keyframes oh-monte{from{opacity:0;translate:0 16px}}
@keyframes oh-carte{from{opacity:0;translate:0 40px;rotate:4deg}}
@keyframes oh-reflet{0%,55%{translate:-100% 0}100%{translate:100% 0}}
@keyframes oh-zoom{to{scale:1.12}}
@keyframes oh-scan{50%{top:246px}}
@keyframes oh-pouls{0%{box-shadow:0 0 0 0 #ca0808aa}70%,100%{box-shadow:0 0 0 10px #ca080800}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
const voirPied=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;voirPied.unobserve(x.target);x.target.classList.add('oh-vu')}),{threshold:.3});
const contact=m=>D.general.whatsapp?waLink(m):'#contact';
/* Le compteur de colis défile jusqu'à ta valeur quand on arrive dessus */
const compter=box=>{const b=box.querySelector('.stat b'),v=D.textes.s_chiffre,m=v?.match(/\d(?:[\d\s]*\d)?/);if(!b||!m)return;
const fin=+m[0].replace(/\s/g,''),t0=performance.now(),i=m.index;
const pas=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1800));b.textContent=p<1?v.slice(0,i)+Math.round(fin*(1-(1-p)**3)).toLocaleString('fr-FR')+v.slice(i+m[0].length):v;if(p<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)};
const voir=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;voir.unobserve(x.target);x.target.classList.add('oh-vu');compter(x.target)}),{threshold:.2});
window.ohBloc=(k,rt)=>{const box=rt?.querySelector('.box');if(!box||rt.querySelector('#oh-style'))return;
const s=document.createElement('style');s.id='oh-style';s.textContent=css;rt.append(s);
if(k=='messages'){const sm=box.querySelector(':scope>.sm');if(sm)sm.textContent=D.textes.s_msgSous||'Ils ont reçu leur colis et nous ont écrit. Voici leurs messages.';
box.insertAdjacentHTML('beforeend','<p class="oh-note">🔒 Numéros masqués pour protéger nos clients. Touche un message pour l’agrandir.</p>')}
else box.querySelector(':scope>.row')?.insertAdjacentHTML('beforebegin','<p class="oh-txt">Chaque jour, on te montre les colis qui partent de chez nous. Le prochain pourrait être le tien.</p>');
voir.observe(box)};
function habiller(){for(const k of ['messages','commandes'])window.ohBloc(k,$('#bloc-'+k)?.shadowRoot)}
function poser(){
habiller();
const boite=location.hash=='#suivi'&&$('#num')?.closest('.box');
if(boite&&!app.querySelector('.oh-suivi')){
boite.insertAdjacentHTML('beforebegin',`<div class="oh-suivi"><p>Ton colis, étape par étape</p><div class="oh-route"><span><i>🚚</i></span></div><div class="oh-et">${[['✅','Confirmée'],['📦','Préparation'],['🚚','Expédiée'],['🏠','Livrée']].map(([i,t],k)=>`<div style="animation-delay:${k*.15}s"><b style="animation-delay:${k*.8}s">${i}</b>${t}</div>`).join('')}</div></div>`);
boite.insertAdjacentHTML('afterend',`<a class="oh-lien" href="${e(contact('J’ai une question sur ma commande'))}">Un souci avec ta commande ? Écris-nous</a>`)}
const f=$('#pied'),pg=f?.querySelector('.pg'),rs=f?.querySelector('.rs');
if(pg&&!f.querySelector('.oh-tapes')){
const ruban=(l,c)=>{const m=Array.from({length:3},()=>l).flat().map(t=>`<span>${e(t)}  ✦</span>`).join('');return `<div class="oh-tape ${c}"><div>${m}${m}</div></div>`};
pg.insertAdjacentHTML('beforebegin',`<div class="oh-tapes" aria-hidden="true">${ruban(D.bandeau,'')}${ruban([D.general.nom,D.pied.description],'oh-blanc')}</div>`);
const icones=['<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>','<path d="M6 11h12v9H6z"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>','<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>','<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="M8 5 4 9l4 4"/>'];
pg.firstElementChild.insertAdjacentHTML('afterend',`<div class="oh-gar">${D.bandeau.slice(0,4).map((t,k)=>`<div><i><svg viewBox="0 0 24 24" aria-hidden="true">${icones[k].replace(/\/>/g,' pathLength="1"/>')}</svg></i>${e(t)}</div>`).join('')}</div>`);
rs?.insertAdjacentHTML('beforebegin',`<a class="oh-cta" href="${e(contact('Bonjour, j’ai une question'))}">Une question ? Écris-nous</a>`);
for(const n of [f.querySelector('.oh-gar'),rs])n&&voirPied.observe(n)}}
let attente;
new MutationObserver(()=>{cancelAnimationFrame(attente);attente=requestAnimationFrame(poser)}).observe(app,{childList:true});
poser();setTimeout(poser,800);
})();
