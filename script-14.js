
(()=>{
// À REMPLIR avec TES fichiers
const VIDEOS=[],PHOTOS=[],MESSAGES=[],STOCK=[],COLIS=[]; // COLIS : {img,nom,pays,quand}
const PSEUDO='@ta_marque',STATS=[['…','COLIS EXPÉDIÉS'],['24-72 h','EXPÉDITION']];
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,700;1,900&family=Permanent+Marker&display=swap">');
document.head.insertAdjacentHTML('beforeend','<style>html.uk #app>:not(#newsletter){display:none!important}html.uk #pied{padding-bottom:90px!important}html,body{max-width:100%;overflow-x:hidden!important;overscroll-behavior-x:none}@supports(overflow:clip){html,body,#app,#pied{overflow-x:clip!important}}*{touch-action:pan-x pan-y}input,select,textarea{font-size:16px!important}</style>');
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,ev=>ev.preventDefault(),{passive:false}));
document.addEventListener('touchmove',ev=>{if(ev.touches.length>1)ev.preventDefault()},{passive:false});
// Tes bandeaux : défilant + offre et code promo de ta boutique
let bar;
function promo(i){const t=document.createElement('template');t.innerHTML=product(i);
 const b=[...t.content.querySelectorAll('.u-ban,.u-urg,.u-code')].map(n=>n.outerHTML).join('');
 const h=(D.sections.bandeau?`<div class="tick"><div>${(D.bandeau.map((v,k)=>EMO[k%4]+' '+e(trad(v))).join('  •  ')+'  •  ').repeat(6)}</div></div>`:'')+`<section class="fiche u" style="display:flex;flex-direction:column;gap:12px;padding:12px;max-width:480px;margin:auto">${b}</section>`;
 if(bar.last!==h){bar.innerHTML=bar.last=h;tick()}}
const CSS=`*{box-sizing:border-box;margin:0;padding:0;touch-action:pan-x pan-y}:host{display:block;overflow:hidden;background:radial-gradient(130% 22% at 0% 0%,#ca080826,transparent 70%),var(--bg);color:var(--tx);font:14px/1.45 Archivo,Helvetica,sans-serif}
.w{max-width:480px;margin:auto;padding-bottom:24px}.p{padding:0 12px}button,select{font:inherit;color:inherit;cursor:pointer}img,video{width:100%;height:100%;object-fit:cover;display:block}
.top{background:color-mix(in srgb,var(--a) 8%,var(--card));text-align:center;padding:calc(6px + env(safe-area-inset-top)) 8px 8px;border-radius:0 0 14px 14px;box-shadow:0 3px 10px #0001;color:var(--a);font-weight:700;font-size:11px}.back{position:absolute;left:8px;border:0;background:none;font-size:20px}
.mk,em{font-family:'Permanent Marker',cursive;font-style:normal;background:linear-gradient(90deg,#fff 40%,#FFB3B3 72%,#CA0808);-webkit-background-clip:text;background-clip:text;color:transparent}.t{font-style:italic;font-weight:900;text-transform:uppercase;line-height:1.15}
.gal{position:relative;margin:10px 12px}.gal .row{gap:0;border-radius:6px;background:#161010}.gal .s{flex:0 0 100%;aspect-ratio:1}.gal img{object-fit:contain}
.row{display:flex;gap:9px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.row>*{flex:none}
.ar{border:0;width:30px;height:30px;border-radius:50%;background:#161010;color:#FFFFFF;box-shadow:0 2px 8px #0002;font-size:18px}.gal>.ar{position:absolute;top:46%}
.th{width:45px;height:45px;border:1px solid #322A2A;border-radius:9px;overflow:hidden;background:#1B1515}.th.on{border:2px solid var(--a)}
h1{font-size:20px;margin:12px 0 8px}.red{color:#FF5A5A}.pill{display:inline-block;background:var(--grad,var(--a));color:#FFFFFF;border-radius:20px;padding:4px 10px;font-size:10px;font-weight:700}
.star{color:#FF8A8A;letter-spacing:1px}.sm{font-size:11px;color:#C9B3B3}
.hot{display:flex;gap:10px;align-items:center;background:color-mix(in srgb,var(--a) 8%,var(--card));border:1px solid color-mix(in srgb,var(--a) 30%,transparent);border-radius:11px;padding:9px;margin:12px 0;font-size:11px;font-weight:700}.hot>span{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--grad,var(--a))}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e22;margin-right:5px;animation:pu 1.2s infinite}@keyframes pu{50%{opacity:.3;transform:scale(1.5)}}
.flex{display:flex;justify-content:space-between;align-items:center;gap:8px}
select{width:100%;padding:12px;border:1.5px solid var(--tx);border-radius:12px;background:var(--surf,var(--card));font-weight:700;text-transform:uppercase;margin:8px 0;font-size:16px}
.soft{background:color-mix(in srgb,var(--a) 8%,var(--card));border-radius:11px;padding:10px;font-size:11px;margin-bottom:12px}
.btn{position:relative;overflow:hidden;display:block;width:100%;border:0;border-radius:30px;padding:15px;background:var(--grad,var(--a));color:#FFFFFF;font-weight:700;letter-spacing:1px;box-shadow:0 8px 16px #0003}.btn:after{content:'';position:absolute;top:0;bottom:0;left:-50%;width:30%;background:linear-gradient(100deg,transparent,#fff5,transparent);animation:sh 2.8s infinite}@keyframes sh{60%,to{left:130%}}
.gift{display:inline-block;margin-left:10px;animation:wg 1.8s infinite}@keyframes wg{10%,30%{transform:rotate(-20deg)}20%,40%{transform:rotate(20deg)}50%{transform:none}}
.card{background:var(--surf,var(--card));border-radius:13px;overflow:hidden;border:1px solid #322A2A}.apple{background:#0E0B0B;color:#FFFFFF;border-radius:30px;padding:11px;text-align:center;font-weight:700}
.three{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:10px;font-weight:700;gap:4px;margin:14px 0}
.steps{padding:14px 4px;margin:12px 0}.steps .three{margin:0;position:relative}.steps .three:before,.steps .three:after{content:'';position:absolute;top:17px;left:17%;width:66%;height:2px;background:#322A2A}.steps .three:after{background:var(--grad,var(--a));animation:ln 4s infinite}@keyframes ln{from{width:0}70%,to{width:66%}}
.steps i{position:relative;z-index:1;display:grid;place-items:center;width:36px;height:36px;margin:0 auto 5px;border:1.5px solid var(--a);border-radius:50%;background:#161010;font-style:normal;animation:st 4s infinite}.steps div div:nth-child(2) i{animation-delay:1.3s}.steps div div:nth-child(3) i{animation-delay:2.6s}@keyframes st{0%,30%{background:var(--grad,var(--a));transform:scale(1.12)}}
details{border-bottom:1px solid #322A2A;padding:15px 0;font-weight:700}summary{list-style:none;display:flex;justify-content:space-between}summary:after{content:'+'}
.box.noir{background:linear-gradient(150deg,#1C1515,#000)!important;color:#FFFFFF}.box.noir h2,.box.noir .sm{color:#FFFFFF!important}.box.noir .card{color:#FFFFFF}.duo{display:block;width:100%;margin:10px 0 0;padding:14px;border:2px solid var(--a);border-radius:18px;background:color-mix(in srgb,var(--a) 10%,#161010);color:var(--a);font:inherit;cursor:pointer}.duo span{display:block;font-size:12px}.sec{text-align:center;margin-top:28px}.sec h2{font-size:25px;margin-bottom:4px}.sec .row{margin-top:14px;padding-left:12px;text-align:left}
.tk{text-shadow:-2px 0 #25f4ee,2px 0 #fe2c55}
.vid{position:relative;width:132px;height:230px;border-radius:12px;overflow:hidden}.tag{position:absolute;top:7px;left:7px;background:#000c;color:#FFFFFF;border-radius:20px;padding:2px 7px;font-size:9px;font-weight:700}.vid .pill{position:absolute;bottom:8px;left:8px;right:8px;text-align:center}
.ph{display:grid;place-items:center;width:100%;height:100%;background:linear-gradient(145deg,#161010,#161010);font-size:30px;color:#FFFFFF;text-align:center}
.follow{display:inline-block;margin-top:14px;background:#0E0B0B;color:#FFFFFF;border-radius:30px;padding:10px 20px;font-size:11px;font-weight:700;box-shadow:-3px 0 #25f4ee,3px 0 #fe2c55}
.br{color:inherit;text-decoration:none;border:1px solid #322A2A;background:var(--surf,var(--card));border-radius:20px;padding:6px 15px;font-size:12px}
.rev{width:195px}.rev .im{height:195px;position:relative}.rev .im:after{content:'⤢';position:absolute;right:8px;bottom:8px;width:36px;height:36px;border-radius:50%;background:#161010;display:grid;place-items:center;font-size:17px;box-shadow:0 4px 12px #0005}.rev p{padding:8px 10px;font-size:12px}
.box{margin:24px 12px 0;background:color-mix(in srgb,var(--a) 8%,var(--card));border:1px solid color-mix(in srgb,var(--a) 30%,transparent);border-radius:14px;padding:14px 8px}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;height:330px;overflow:hidden;margin-top:10px;mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}.col{animation:up 18s linear infinite}.col:nth-child(2){animation-duration:25s}@keyframes up{to{transform:translateY(-50%)}}.cap{position:absolute;left:0;right:0;bottom:0;background:#000b;color:#FFFFFF;font-size:10px;padding:4px 6px}.msg{position:relative;height:145px;margin-bottom:7px;border-radius:9px;overflow:hidden}
.col2{width:125px}.col2 .im{height:165px;position:relative}.col2 p{padding:6px 8px;font-size:10px}.stat{background:var(--grad,var(--a));color:#FFFFFF;border-radius:11px;padding:8px;flex:1;font-size:10px}.stat b{display:block;font-size:16px}
.prod{width:155px;color:inherit;text-decoration:none}.prod .im{height:155px}.prod p{padding:8px;font-size:11px}.slide{width:70%;margin-top:12px;accent-color:var(--a);touch-action:pan-y}
.fan{position:relative;height:330px;margin-top:16px;touch-action:pan-y}.fan>div{position:absolute;left:50%;top:0;width:190px;height:300px;margin-left:-95px;border-radius:16px;overflow:hidden;border:2px solid #fff;box-shadow:0 10px 24px #0004;transition:.4s}
.fast{margin:14px 12px;background:linear-gradient(150deg,#1C1515,#000);color:#FFFFFF;border-radius:16px;padding:10px;font-size:10px}.fast button{border:1px solid #FF8A8A;background:var(--grad,var(--a));color:#FFFFFF;border-radius:20px;padding:8px 10px;font-size:10px;font-weight:700}
.bar{position:fixed;bottom:0;left:0;right:0;display:flex;gap:8px;padding:9px 10px calc(9px + env(safe-area-inset-bottom));background:var(--bg);border-top:1px solid #322A2A;z-index:6}.bar select{flex:1;margin:0;text-transform:none;border:1px solid #322A2A}.bar .btn{flex:1;padding:12px 4px;font-size:12px}
.up{position:fixed;right:12px;bottom:84px;width:36px;height:36px;border-radius:50%;border:0;background:var(--grad,var(--a));color:#FFFFFF;z-index:6}
dialog{width:100%;height:100%;max-width:none;max-height:none;border:0;background:#000e;padding:20px;color:#FFFFFF}dialog[open]{display:grid;place-items:center}dialog img,dialog video{max-width:92vw;max-height:80vh;width:auto;height:auto}dialog .ph{width:80vw;height:60vh;color:#000}dialog button{position:absolute;top:50px;right:16px}.card{background:#fff!important;color:#120404;border:0}.card .sm{color:#6b6567}.card b.red{color:#CA0808!important}.card .hot{background:#f6eeee!important;color:#120404}.gal .row,.th{background:#fff!important}.apple,.follow,.duo{background:#fff!important;color:#120404!important}.w .box.noir{background:#fff!important;color:#120404!important}.w .box.noir h2,.w .box.noir .sm{color:#120404!important}.w .box.noir .card{background:#f3f1f1!important;color:#120404!important}.w .box.noir em{background-image:linear-gradient(90deg,#120404,#CA0808)}
:host{background:var(--bg)}
.p{display:flex;flex-direction:column;gap:12px}.p>*{margin:0}
.vignettes{justify-content:safe center}
h1{margin:4px 0 -4px;font-size:22px}
.prix{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.prix b{font-size:24px}
.coloris{margin-bottom:-6px}
@keyframes clign{50%{opacity:.45}}
.taille{margin-bottom:-4px}.lien{border:0;background:none;text-decoration:underline;font-size:12px}
select{margin:0}
.btn{isolation:isolate;transform:translateZ(0)}
.btn:after{left:0;width:100%;background:linear-gradient(105deg,transparent 38%,#ffffff3d 50%,transparent 62%);transform:translateX(-100%);animation:sh 3.6s ease-in-out infinite;pointer-events:none}
@keyframes sh{0%{transform:translateX(-100%)}55%,100%{transform:translateX(100%)}}
.w .duo{margin:-2px 0 0;padding:11px;border:1.5px solid #ffffff40;border-radius:30px;background:transparent!important;color:#fff!important}.duo b{font-size:13px}.duo span{font-size:11px;opacity:.7}
.paie{text-align:center;font-size:11px;color:#C9B3B3}.klarna{background:#ffa8cd;color:#000;border-radius:4px;padding:1px 6px;font-weight:700}
svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.rassure{margin:0;padding:12px 0;border-block:1px solid #ffffff1a;font-size:11px}.rassure div{display:flex;flex-direction:column;align-items:center;gap:6px;line-height:1.3}.rassure svg{color:#ff4d4d;width:26px;height:26px}
.steps{padding:14px 8px 10px;margin:0;font-size:12px}.steps .three{font-size:12px}.steps .sm{font-size:11px}
.steps .three:before,.steps .three:after{top:19px;left:16.6%;width:66.8%}.steps .three:before{background:#e9e2e2}
.steps i{width:40px;height:40px;background:#fff;color:#CA0808;animation:etape 4.5s infinite}.steps .three>div:nth-child(2) i{animation-delay:1.5s}.steps .three>div:nth-child(3) i{animation-delay:3s}
@keyframes etape{0%,28%{background:#CA0808;color:#fff;transform:scale(1.1)}40%,100%{background:#fff;color:#CA0808;transform:none}}
.steps .hot{margin:12px 0 0;justify-content:center;text-align:center}
details{padding:13px 0;margin-bottom:-12px}details .soft{margin:10px 0 0;font-size:12px}details p{margin-top:8px}
.w>.sec:not(.box){margin:28px 0 0;padding-top:28px;border-top:1px solid #ffffff17}
.w>.p+.sec{margin-top:36px}
.sec>ma-avis,.sec>ma-tenue{display:block}.w>.sec.avis{border-top:0;margin-top:8px;padding-top:0}
ma-tenue{scroll-margin-top:90px}
.mot{position:relative;width:180px;height:240px;border-radius:14px;overflow:hidden;background:#161010}
.stats{margin:12px 12px 0}
.stock .fan{height:340px}.fan>div{background:#161010}
.direct{position:absolute;top:10px;left:10px;display:none;align-items:center;gap:6px;background:#CA0808;color:#fff;border-radius:6px;padding:4px 9px;font:800 11px Archivo,sans-serif;letter-spacing:.14em}
.direct i{width:7px;height:7px;border-radius:50%;background:#fff;animation:clign 1s infinite}
.fan>.devant{border-color:#ff2b2b;animation:halo 1.8s ease-out infinite}.fan>.devant .direct{display:flex}
.fan>.devant:after{content:'';position:absolute;inset:12px;pointer-events:none;background:linear-gradient(#fff,#fff) top right/22px 2px,linear-gradient(#fff,#fff) top right/2px 22px,linear-gradient(#fff,#fff) bottom right/22px 2px,linear-gradient(#fff,#fff) bottom right/2px 22px,linear-gradient(#fff,#fff) bottom left/22px 2px,linear-gradient(#fff,#fff) bottom left/2px 22px;background-repeat:no-repeat}
@keyframes halo{0%{box-shadow:0 0 0 0 #ff2b2bb3}100%{box-shadow:0 0 0 14px #ff2b2b00}}
.box:not(.noir){color:#fff}
.filme{position:relative}.filme>.direct{display:flex;z-index:3;pointer-events:none}
.filme:after{content:'';position:absolute;inset:0;border:2px solid #ff2b2b;border-radius:inherit;pointer-events:none;z-index:2;animation:cadre 1.8s ease-in-out infinite}
.filme:before{content:'';position:absolute;inset:8px;pointer-events:none;z-index:2;background:linear-gradient(#fff,#fff) top right/16px 2px,linear-gradient(#fff,#fff) top right/2px 16px,linear-gradient(#fff,#fff) bottom right/16px 2px,linear-gradient(#fff,#fff) bottom right/2px 16px,linear-gradient(#fff,#fff) bottom left/16px 2px,linear-gradient(#fff,#fff) bottom left/2px 16px;background-repeat:no-repeat}
@keyframes cadre{0%,100%{box-shadow:inset 0 0 0 0 #ff2b2b00;opacity:.55}50%{box-shadow:inset 0 0 18px 2px #ff2b2baa;opacity:1}}
.col2 .im{border-radius:12px 12px 0 0}.col2 .direct{top:7px;left:7px;padding:3px 7px;font-size:9px}
.ecran{margin-top:10px;border-radius:12px}.ecran .cols{margin-top:0}
.bar{transform:translateY(110%);transition:transform .25s}.bar.on{transform:none}
@media(min-width:800px) and (min-height:500px){.p>.btn{align-self:center;width:100%;max-width:360px}.bar{justify-content:center}.bar select{flex:0 1 240px}.bar .btn{flex:0 1 360px}}
.up{opacity:0;pointer-events:none;transition:opacity .25s}.up.on{opacity:.85;pointer-events:auto}
.star,.st,.etoiles{color:#ffb400!important}
.up{bottom:calc(84px + env(safe-area-inset-bottom))}
.w .steps .three:after{animation:ln2 4.5s linear infinite}
.w .steps .three>div:nth-child(n) i{animation:e1 4.5s linear infinite}
.w .steps .three>div:nth-child(2) i{animation-name:e2}.w .steps .three>div:nth-child(3) i{animation-name:e3}
@keyframes ln2{0%,8%{width:0;opacity:1}33%,41%{width:33.4%}66%,94%{width:66.8%;opacity:1}100%{width:66.8%;opacity:0}}
@keyframes e1{0%,94%{background:#CA0808;color:#fff}100%{background:#fff;color:#CA0808}}
@keyframes e2{0%,31%{background:#fff;color:#CA0808}34%,94%{background:#CA0808;color:#fff}100%{background:#fff;color:#CA0808}}
@keyframes e3{0%,64%{background:#fff;color:#CA0808}67%,94%{background:#CA0808;color:#fff}100%{background:#fff;color:#CA0808}}
.mq-z{overflow:hidden;margin-top:12px;-webkit-mask-image:linear-gradient(90deg,#0000,#000 8%,#000 92%,#0000)}
.mq-t{display:flex;width:max-content;animation:mq 24s linear infinite}.mq-t.inv{animation-direction:reverse;animation-duration:30s}
.mq-z:active .mq-t{animation-play-state:paused}@keyframes mq{to{transform:translateX(-50%)}}
.mq{display:flex;align-items:center;gap:10px;margin-right:10px;padding:8px 18px 8px 8px;border-radius:99px;background:#fff;color:#161010;text-decoration:none}
.mq i{flex:none;width:46px;height:46px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#CA0808;color:#fff;font:italic 900 20px Archivo,sans-serif}
.mq img,.mq video{width:100%;height:100%;object-fit:cover}
.mq b{display:block;font:italic 900 14px Archivo,sans-serif;text-transform:uppercase;white-space:nowrap}.mq small{font-size:11px;color:#6b6567}
@media(prefers-reduced-motion:reduce){.mq-z{overflow-x:auto}}
:host{overflow:clip!important}
.onglets{position:sticky;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:9px 12px;background:var(--bg);border-bottom:1px solid #8883;scrollbar-width:none}
.onglets button{flex:none;margin:0;padding:8px 14px;border-radius:99px;border:1px solid #8886;background:transparent;color:inherit;font-size:12px;font-weight:700}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important}}`;
let host,root,cur,size='',pos=0,timers=[],views=3;
const ph=(i,t)=>`<div class="ph"><div>${i}<br><small style="font-size:11px">${t}</small></div></div>`;
const PLEIN=`
:is(.gal .s,.th,.im,.mot,.msg,.vid,.fan>div)>:is(img,video):not([style*="fit:contain"]):not([style*="fit: contain"]){width:100%;height:100%;object-fit:cover!important}
.sec.vx{margin:28px 10px 0!important;padding:22px 0 16px!important;border:1px solid color-mix(in srgb,var(--a) 34%,transparent)!important;border-radius:26px;background:linear-gradient(170deg,#220b0c,#0b0708 62%)!important;overflow:hidden;text-align:center;box-shadow:0 18px 40px #0007}
.vx .vx-tag{display:inline-block;padding:5px 12px;border:1px solid color-mix(in srgb,var(--a) 70%,#fff0);border-radius:30px;font-size:10px;font-weight:800;letter-spacing:.14em;color:#ffd3d3}
.vx h2.t{margin:10px 12px 4px!important;font-size:24px!important;color:#fff}
.vx .sm,.vx .vx-date{max-width:32ch;margin:0 auto;padding:0 8px;font-size:12.5px;color:#d9c4c4}
.vx .vx-date{text-transform:capitalize}
.vx .row{gap:12px;margin-top:16px!important;padding:0 16px 4px!important;text-align:left;scroll-padding:16px}
.vx .vx-msg{scroll-snap-type:x mandatory}
.vx .vx-msg .mot{width:66%!important;max-width:250px;height:auto!important;aspect-ratio:3/4;border-radius:18px;border:1px solid #ffffff24;scroll-snap-align:start;box-shadow:0 10px 24px #0008}
.vx .mot .cap{padding:26px 12px 11px;font-size:12px;line-height:1.35;background:linear-gradient(transparent,#000e)}
.vx .vx-aide{margin-top:10px;font-size:11px;color:#a98f8f}
.vx .vx-cmd .col2{width:46%!important;max-width:185px;border-radius:18px;background:#171012;border:1px solid #ffffff1f}
.vx .vx-cmd .col2 .im{height:auto!important;aspect-ratio:4/5}
.vx .vx-cmd .col2 p{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 11px 12px;font-size:11.5px;color:#fff;background:#171012}
.vx .vx-cmd .col2 p b{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:12.5px;color:#fff}
.vx .vx-ok{margin-top:2px;padding:3px 9px;border-radius:20px;background:#1f7a4a33;border:1px solid #3ecf8266;color:#7df0b0;font-weight:700;font-size:10.5px}
.vx .stats{margin:14px 16px 0!important;gap:8px}
.vx .stats .stat{display:flex;justify-content:center;align-items:baseline;gap:8px;padding:11px 8px;border-radius:14px;text-align:center}
.vx .stats .stat b{display:inline;font-size:17px}.vx .stats .stat span{font-size:10px;letter-spacing:.08em;text-transform:uppercase}`;
const im=(v,i,t)=>v?media(v):ph(i,t);
const fill=(a,n=5)=>a.length?a:Array(n).fill('');
const head=(k,h,s)=>`<div class="sm red"><b>${k}</b></div><h2 class="t">${h}</h2><div class="sm">${s}</div>`;
const day=n=>new Date(Date.now()+n*864e5).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
// Messages et commandes : ajoutés depuis ton admin (ou dans les listes en haut)
const ex=k=>(D.extras?.[k]||[]).filter(a=>a.media);
function boxes(){const M=[...MESSAGES.map(m=>({media:m})),...ex('messages')],C=[...COLIS,...ex('commandes').map(a=>{const[n,p]=(a.texte||'').split(',');return{img:a.media,nom:a.nom||n?.trim()||'Commande',pays:a.pays||p?.trim()||'—',quand:a.date?'Expédié le '+new Date(a.date).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):'Expédié'}})];
return `<div class="box sec"><span class="pill">MESSAGES CLIENTS</span><h2 class="t">Vos <em>messages</em></h2><div class="sm">Photos et messages envoyés après réception.</div><div class="ecran filme"><div class="cols">${[0,1,2].map(c=>{const l=(M.length?Array(Math.ceil(9/M.length)).fill(M).flat():fill(M,9)).filter((_,k)=>k%3==c);return `<div class="col">${[...l,...l,...l,...l].map(v=>`<div class="msg" data-zoom>${im(v.media,'','Message')}${v.nom||v.pays||v.texte?`<p class="cap"><b>${e([v.nom,v.pays].filter(Boolean).join(' · '))}</b> ${e(v.texte||'')}</p>`:''}</div>`).join('')}</div>`}).join('')}</div><span class="direct"><i></i>LIVE</span></div></div>
<div class="box sec"><span class="pill">EN DIRECT DE L’ENTREPÔT</span><h2 class="t" style="font-size:19px">Les commandes <em>du jour</em></h2><span class="pill">${day(0)}</span><div class="row auto">${fill(C).map(c=>`<div class="card col2"><div class="im filme" data-zoom>${im(c.img,'','Photo colis')}<span class="direct"><i></i>LIVE</span></div><p><b class="t">${e(c.nom||'Exemple')}</b><br>→ ${e(c.pays||'Pays')}<br>✓ ${e(c.quand||'Date d’envoi')}</p></div>`).join('')}</div><div class="flex" style="margin-top:12px">${STATS.map(s=>`<div class="stat"><b>${s[0]}</b>${s[1]}</div>`).join('')}</div></div>
`}
function defile(rt){rt.querySelectorAll('.auto').forEach(r=>{if(horsVue(r)||Date.now()<(r.hold||0)||r.scrollWidth<=r.clientWidth)return;r.scrollLeft+=r.querySelector('.rev')?4:1;if(r.scrollLeft>=r.scrollWidth-r.clientWidth-1)r.scrollLeft=0})}
// Section sur la page d’accueil, avant l’inscription aux promotions
const hotes={};
// Photos du slide : le texte de la photo (nom exact du produit) donne le lien
function diapos(){const trouve=t=>{const n=slug(t||'');return t?D.produits.findIndex(p=>slug(p.nom)==n):-1};
 const l=[...STOCK.map(v=>({v,t:''})),...ex('stock').map(a=>({v:a.media,t:a.lien||a.texte,u:a.url}))].map(c=>({...c,k:trouve(c.t)}));
 return l.length?l:D.produits.map((p,k)=>({v:p.image,t:p.nom,k})).filter(c=>c.k!=cur).slice(0,7)}
function hote(nom,h){let n=hotes[nom];
  if(!n){n=hotes[nom]=document.createElement('div');n.id='bloc-'+nom;const rt=n.attachShadow({mode:'open'});
   ['pointerdown','touchmove','wheel'].forEach(t=>rt.addEventListener(t,ev=>{const r=ev.target.closest?.('.auto');if(r)r.hold=Date.now()+3000},{passive:true}));
   rt.addEventListener('click',ev=>{const d=rt.querySelector('dialog');if(d.open)return d.close();const z=ev.target.closest('[data-zoom]');if(!z)return;const m=z.querySelector('img,video,.ph').cloneNode(true);if(m.tagName=='VIDEO')m.controls=true;d.innerHTML='<button class="ar">×</button>';d.append(m);d.showModal()});
   setInterval(()=>defile(rt),30)}
  if(n.last!==h){n.shadowRoot.innerHTML=`<style>${CSS}${PLEIN}:host(.hors-vue) *,:host(.hors-vue) *::before,:host(.hors-vue) *::after{animation-play-state:paused!important}.box.noir{background:linear-gradient(150deg,#1C1515,#000)!important;color:#FFFFFF}.box.noir h2,.box.noir .sm{color:#FFFFFF!important}.box.noir .card{color:#FFFFFF}</style><div class="w">${h}</div><dialog></dialog>`;n.last=h}
  return n}
function boxesAcc(){
 const M=[...MESSAGES.map(m=>({media:m})),...ex('messages')],C=[...COLIS,...ex('commandes').map(c=>{const[n,p]=(c.texte||'').split(',');return{img:c.media,nom:c.nom||n?.trim()||'Commande',pays:c.pays||p?.trim()||'',quand:c.date?'Expédié le '+new Date(c.date).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):'Expédié'}})];
 const chiffre=D.textes.s_chiffre,stats=STATS.filter((v,k)=>k||chiffre);
 const legende=v=>v.nom||v.pays||v.texte?`<p class="cap"><b>${e([v.nom,v.pays].filter(Boolean).join(' · '))}</b> ${e(v.texte||'')}</p>`:'';
 return (M.length?`<div class="sec vx"><span class="vx-tag">MESSAGES CLIENTS</span><h2 class="t">Vos <em>messages</em></h2><div class="sm">Photos et messages envoyés après réception.</div><div class="row vx-msg">${M.map(v=>`<div class="mot filme" data-zoom>${im(v.media,'','Message')}${legende(v)}<span class="direct"><i></i>LIVE</span></div>`).join('')}</div><div class="vx-aide">Glisse pour en voir plus · touche pour agrandir</div></div>`:'')
 +(C.length?`<div class="sec vx"><span class="vx-tag">EN DIRECT DE L’ENTREPÔT</span><h2 class="t">Les commandes <em>du jour</em></h2><div class="vx-date">${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</div><div class="row auto vx-cmd">${C.map(c=>`<div class="card col2"><div class="im filme" data-zoom>${im(c.img,'','Photo colis')}<span class="direct"><i></i>LIVE</span></div><p><b class="t">${e(c.nom||'Commande')}</b>${c.pays&&c.pays!='—'?`<span>→ ${e(c.pays)}</span>`:''}<span class="vx-ok">✓ ${e(c.quand||'Expédié')}</span></p></div>`).join('')}</div><div class="flex stats">${stats.map(v=>`<div class="stat"><b>${v[0]}</b><span>${v[1]}</span></div>`).join('')}</div></div>`:'')}
function bloc(k,nom){const t=document.createElement('template');t.innerHTML=boxes();const[m,c]=t.content.children,x=k=='messages'?m:c;x.querySelector(':scope>.pill')?.remove();if(k=='commandes')x.classList.add('noir');const n=hote(nom,x.outerHTML);(window.blocs||=new Map).set(n,k);window.decorer?.(k,n.shadowRoot);return n}
function accueil(){const app=document.querySelector('#app');if(!['','#accueil'].includes(location.hash)||!app)return;
  const fin=app.querySelector(':scope>#newsletter');
  [[bloc('commandes','commandes'),['avis','saisons']],[bloc('messages','messages'),['avis','affiche']]].forEach(([n,apres])=>{
   const a=apres.map(k=>app.querySelector(':scope>#'+k)).find(Boolean);a?a.after(n):fin?fin.before(n):app.append(n)})}
const IC={
sac:'<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
camion:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
colis:'<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>',
retour:'<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="M8 5 4 9l4 4"/>',
cadenas:'<path d="M6 11h12v9H6z"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const jour=(n,o)=>new Date(Date.now()+n*864e5).toLocaleDateString('fr-FR',o);
const periode=(a,b)=>jour(a,{month:'short'})==jour(b,{month:'short'})?`${jour(a,{day:'numeric'})} – ${jour(b,{day:'numeric',month:'short'})}`:`${jour(a,{day:'numeric',month:'short'})} – ${jour(b,{day:'numeric',month:'short'})}`;
function mqBloc(noms){if(!noms.length)return '';
const tuile=m=>{const l=D.produits.filter(p=>p.marque==m),img=D.marques.find(x=>x.nom==m)?.image||l.find(p=>p.image)?.image;return `<a class="mq" href="#c-${slug(m)}"><i>${img?media(img):e(m[0])}</i><span><b>${e(m)}</b><small>${l.length} article${l.length>1?'s':''}</small></span></a>`};
const ligne=(a,c)=>{const h=Array(Math.ceil(6/a.length)).fill(a).flat().map(tuile).join('');return `<div class="mq-z"><div class="mq-t ${c}">${h+h}</div></div>`};
return `<div class="sec mqs"><h2 class="t">Les marques <em>disponibles</em></h2>${ligne(noms,'')}${noms.length>2?ligne([...noms].reverse(),'inv'):''}</div>`}
function html(i,x){
 const imgs=[x.image,x.image2,...(x.images||[])].filter((v,k,a)=>v&&a.indexOf(v)==k),g=imgs.length?imgs:[''];
 const sizes=(x.tailles||'').split(',').map(v=>v.trim()).filter(Boolean),out=stockDe(x)===0;
 const mot=sizes.length&&sizes.every(v=>/^\d/.test(v))?'pointure':'taille';
 const sel=`<select aria-label="Choisis ta ${mot}"><option value="">Choisis ta ${mot}</option>${sizes.map(v=>`<option ${v==size?'selected':''}>${e(v)}</option>`).join('')}</select>`;
 const add=`<button class="btn" data-do="add" ${out?'disabled':''}>${out?'ÉPUISÉ':'AJOUTER AU PANIER'}</button>`;
 const av=avisDe(x.nom),base=n=>n.split(' - ')[0],vars=D.produits.map((p,k)=>[p,k]).filter(([p])=>base(p.nom)==base(x.nom));
 const [a,b]=x.nom.split(' - ');
 const note=av.length?(av.reduce((s,r)=>s+(+r.note||5),0)/av.length).toFixed(1):'';
 const looks=(D.extras.looks||[]).some(l=>l.media);
 const tiktoks=[...VIDEOS,...(D.videos||[]).map(v=>v.video)].filter(Boolean);
 const marques=[...new Set(D.produits.map(p=>p.marque).filter(Boolean))];
 const duo=D.panier.cadeau&&!+D.panier.montantCadeau&&+D.panier.articlesPourCadeau>1?D.panier.articlesPourCadeau+' articles = '+e(D.panier.cadeau):'Haut, bas, sacoche : choisis ce qui va avec';
 return `<div class="w"><nav class="onglets">${[['.gal','Produit'],['.steps','Livraison'],['ma-tenue','Tenue'],['.sec.avis','Avis'],['#pr','Similaires']].map(([c,t])=>`<button type="button" data-aller="${c}">${t}</button>`).join('')}</nav><div class="gal"><div class="row" id="g">${g.map(v=>`<div class="s" data-zoom>${im(v,'','Photo produit')}</div>`).join('')}</div>${g.length>1?'<button class="ar" style="left:8px" data-do="prev" aria-label="Photo précédente">‹</button><button class="ar" style="right:8px" data-do="next" aria-label="Photo suivante">›</button>':''}</div>
<div class="p">${g.length>1?`<div class="row vignettes">${g.map((v,k)=>`<button class="th ${k?'':'on'}" data-go="${k}" aria-label="Photo ${k+1}">${media(v)}</button>`).join('')}</div>`:''}
<h1 class="t">${e(a)}${b?` - <em>${e(b)}</em>`:''}</h1>
<div class="prix"><b class="red">${eur(x.prix)}</b>${x.ancien>x.prix?`<s class="sm">${eur(x.ancien)}</s><span class="pill">VOUS ÉCONOMISEZ ${eur(x.ancien-x.prix)}</span>`:''}</div>
${av.length?`<div class="sm"><b>${note}/5</b> <span class="star">★★★★★</span> | ${av.length} avis</div>`:''}
${vars.length>1?`<div class="flex sm coloris"><span><b>Coloris :</b> ${e(x.coloris||b||'')}</span><span>${vars.length} coloris</span></div><div class="row">${vars.map(([p,k])=>`<button class="th ${k==i?'on':''}" data-var="${k}" aria-label="${e(p.nom)}">${p.image?media(p.image):''}</button>`).join('')}</div>`:''}
${VUES().vOn?`<div class="hot">${VUES().vEmoji?`<span>${e(VUES().vEmoji)}</span>`:''}<div><div class="t red">${e(VUES().vTitre)}</div>${VUES().vChiffre&&+(vuesOk?views:VUES().vNombre)>0?`<i class="dot"></i><b id="n">${vuesOk?views:e(VUES().vNombre)}</b> ${e(+(vuesOk?views:VUES().vNombre)==1?VUES().vTexte1:VUES().vTexte)}<span id="ex">${vuesOk?'':' (exemple)'}</span>`:''}</div></div>`:''}
${sizes.length?`<div class="flex taille"><b class="t">Taille : <span id="tv">${e(size||'—')}</span></b><button data-do="guide" class="lien">Guide des tailles</button></div>${sel}`:''}
${add}
<button class="duo" data-do="duo"><b>Complète le look avec une 2ᵉ pièce ↓</b><span>${duo}</span></button>
<div class="paie"><span class="klarna">Klarna</span> 3 ou 4 fois · <b>Apple Pay</b> · bientôt</div>
<div class="three rassure"><div>${ico('camion')}Livraison offerte partout dans le monde</div><div>${ico('retour')}Retour sous 14 jours</div><div>${ico('cadenas')}Paiement sécurisé</div></div>
<div class="card steps"><div class="three"><div><i>${ico('sac')}</i>Commandé<div class="sm">${jour(0,{day:'numeric',month:'short'})}</div></div><div><i>${ico('camion')}</i>Expédié<div class="sm">${periode(1,3)}</div></div><div><i>${ico('colis')}</i>Livré<div class="sm">${periode(5,8)}</div></div></div><div class="hot">Photo + vidéo de ta commande sur WhatsApp, avant l’expédition</div></div>
${sizes.length?`<details><summary>Conseils de taille</summary><div class="soft"><b>Ça taille comment ?</b> Taille petit : prends une ${mot} au-dessus.<br><b>Entre deux ${mot}s ?</b> Prends la plus grande.<br><b>Je peux échanger ?</b> Oui, tu as 14 jours pour retourner.</div></details>`:''}
<details><summary>Description</summary><p class="sm">${e(x.description)}</p></details><details><summary>Livraison & Retour Gratuit</summary><p class="sm">Livraison offerte, retour sous 14 jours.</p></details></div>
${mqBloc(marques)}
<div class="sec p"><ma-tenue data-produit="${i}"></ma-tenue>${looks?'<ma-looks></ma-looks>':''}</div>
<div class="sec avis"><ma-avis></ma-avis></div>
<div class="sec">${tiktoks.length?`<h2 class="t"><span class="tk">Vu sur <em>TikTok</em></span></h2><div class="sm">Unboxings et réactions honnêtes. Sans filtre, rien à cacher.</div><div class="row auto">${tiktoks.map(v=>`<div class="vid" data-zoom>${im(v,'','Ta vidéo')}<span class="tag">VU SUR TIKTOK</span><span class="pill">${e(a)}</span></div>`).join('')}</div>${PSEUDO?`<span class="follow">SUIS-NOUS ${PSEUDO}</span>`:''}`:''}
</div>
<div class="ma-sec"></div>
<div class="sec p stock"><h2 class="t">Notre marque.<br>Nos articles. <em>Pour toi.</em></h2><div class="fan">${diapos().map(c=>`<div data-zoom data-p="${c.k}" data-url="${/^https?:/.test(c.u)?e(c.u):''}">${im(c.v,'',e(c.t||'Photo stock'))}<span class="direct"><i></i>LIVE</span></div>`).join('')}</div><div class="flex"><button class="ar" data-do="fl" aria-label="Précédent">‹</button><span class="sm">GLISSE POUR VOIR LE STOCK</span><button class="ar" data-do="fr" aria-label="Suivant">›</button></div>
<div class="fast flex"><span><b class="t">Ça part vite : les tailles partent une à une.</b></span><button data-do="size">JE CHOISIS MA TAILLE</button></div></div>
<div class="sec"><h2 class="t">Vous aimerez <em>aussi</em></h2><div class="row" id="pr">${D.produits.map((p,k)=>k==i?'':`<a class="card prod" href="#produit-${k}"><div class="im">${im(p.image,'','Photo')}</div><p><b class="t">${e(p.nom)}</b><br><b class="red">${eur(p.prix)}</b></p></a>`).join('')}</div></div>
</div>
<div class="bar">${sizes.length?sel:''}${add}</div><button class="up" data-do="up" aria-label="Remonter en haut">↑</button><dialog></dialog>`;
}
/* La barre d’achat et la flèche n’apparaissent qu’une fois le bouton principal dépassé */
function barre(){if(!host)return;const a=root.querySelector('.p>.btn');if(!a)return;const on=a.getBoundingClientRect().bottom<80;root.querySelector('.bar').classList.toggle('on',on);root.querySelector('.up').classList.toggle('on',on)}
addEventListener('scroll',barre,{passive:true});
const q=s=>root.querySelector(s);
function fan(){const c=[...root.querySelectorAll('.fan>div')],n=c.length;c.forEach((el,k)=>{let d=((k-pos)%n+n)%n;if(d>n/2)d-=n;el.style.transform=`translateX(${d*62}px) rotate(${d*7}deg) scale(${1-Math.abs(d)*.08})`;el.style.zIndex=9-Math.abs(d);el.classList.toggle('devant',d==0)})}
function close(){if(!host)return;timers.forEach(clearInterval);host.remove();bar.remove();host=cur=null;document.documentElement.classList.remove('uk')}
function open(){
 const i=location.hash.startsWith('#produit-')?+location.hash.slice(9):-1,x=D.produits[i];if(!x)return close();
 if(cur!==i){close();cur=i;size='';pos=0;host=document.createElement('div');document.querySelector('#app').before(host);bar=document.createElement('div');bar.className='promo-fiche';host.before(bar);root=host.attachShadow({mode:'open'});document.documentElement.classList.add('uk');scrollTo(0,0);wire();paint(i,x);
  timers=[setInterval(()=>{if(VUES().vSource)fetch(VUES().vSource+(VUES().vSource.includes('?')?'&':'?')+'produit='+encodeURIComponent(D.produits[cur]?.nom||'')).then(r=>r.json()).then(j=>{const v=Number(j.vues??j);if(Number.isFinite(v)){views=v;vuesOk=true;const n=q('#n'),x=q('#ex');if(n)n.textContent=v;if(x)x.textContent='';paint(cur,D.produits[cur])}}).catch(()=>{});},4000),
  setInterval(()=>root.querySelectorAll('.auto').forEach(r=>{if(horsVue(r)||Date.now()<(r.hold||0)||r.scrollWidth<=r.clientWidth)return;r.scrollLeft+=r.querySelector('.rev')?4:1;if(r.hasAttribute('data-loop')){if(r.scrollLeft>=r.scrollWidth/4)r.scrollLeft-=r.scrollWidth/4}else if(r.scrollLeft>=r.scrollWidth-r.clientWidth-1)r.scrollLeft=0}),30)];
 }else paint(i,x);
}
function onglets(){const n=q('.onglets'),h=()=>document.querySelector('#head').offsetHeight;n.style.top=h()+'px';n.onclick=ev=>{const b=ev.target.closest('[data-aller]'),c=b&&q(b.dataset.aller);if(c)window.scrollTo({top:c.getBoundingClientRect().top+scrollY-h()-n.offsetHeight-30,behavior:'smooth'})}}
function paint(i,x){promo(i);const h=html(i,x);if(host.last===h.replace(/id="n">\d+/,''))return;host.last=h.replace(/id="n">\d+/,'');const y=host.scrollTop;root.innerHTML=`<style>${CSS}${PLEIN}:host(.hors-vue) *,:host(.hors-vue) *::before,:host(.hors-vue) *::after{animation-play-state:paused!important}</style>${h}`;host.scrollTop=y;fan();q('.ma-sec')?.append(bloc('messages','f-messages'),bloc('commandes','f-commandes'));
 q('#g').onscroll=ev=>{const k=Math.round(ev.target.scrollLeft/ev.target.clientWidth);root.querySelectorAll('[data-go]').forEach((b,j)=>b.classList.toggle('on',j==k))};
 let sx;const f=q('.fan');f.onpointerdown=ev=>sx=ev.clientX;f.onpointerup=ev=>{const d=ev.clientX-sx;if(Math.abs(d)>30){f.moved=Date.now();pos+=d<0?1:-1;fan()}}
 barre();onglets()}
function wire(){
 const hold=ev=>{const r=ev.target.closest?.('.auto');if(r)r.hold=Date.now()+3000};['pointerdown','touchmove','wheel'].forEach(t=>root.addEventListener(t,hold,{passive:true}));
 root.addEventListener('change',ev=>{if(ev.target.tagName!='SELECT')return;size=ev.target.value;root.querySelectorAll('select').forEach(s=>s.value=size);const t=q('#tv');if(t)t.textContent=size||'—'});
 root.addEventListener('click',ev=>{const t=ev.target,d=q('dialog');
  if(d.open)return d.close();
  const go=t.closest('[data-go]'),va=t.closest('[data-var]'),b=t.closest('[data-do]'),z=t.closest('[data-zoom]'),g=q('#g');
  if(go)return g.scrollTo({left:go.dataset.go*g.clientWidth,behavior:'smooth'});
  if(va)return location.hash='produit-'+va.dataset.var;
  if(z){if(Date.now()-(q('.fan').moved||0)<300)return;const f=z.closest('.fan>div');if(f){if(f.dataset.url)return window.open(f.dataset.url,'_blank','noopener');if(+f.dataset.p>=0)return location.hash='produit-'+f.dataset.p}const m=z.querySelector('img,video,.ph').cloneNode(true);if(m.tagName=='VIDEO')m.controls=true;d.innerHTML='<button class="ar">×</button>';d.append(m);return d.showModal()}
  if(!b)return;const a=b.dataset.do,pick=()=>q('select')?.scrollIntoView({block:'center',behavior:'smooth'});
  if(a=='prev'||a=='next')g.scrollBy({left:(a=='next'?1:-1)*g.clientWidth,behavior:'smooth'});
  if(a=='fl'||a=='fr'){pos+=a=='fr'?1:-1;fan()}
  if(a=='duo')q('ma-tenue')?.scrollIntoView({behavior:'smooth'});
  if(a=='up')scrollTo({top:0,behavior:'smooth'});
  if(a=='size'){const c=root.querySelectorAll('.fan>div'),n=c.length,k=n?+c[(pos%n+n)%n].dataset.p:-1;if(k>=0&&k!=cur)location.hash='produit-'+k;else pick()}
  if(a=='back')location.hash='';
  if(a=='guide'){d.innerHTML='<p>Guide des tailles : ajoute ton tableau ici.</p>';d.showModal()}
  if(a=='add'){if(q('select')&&!size)return pick();cart.push(cur);sz.push(size);saveCart();location.hash='panier'}
 });
}
// Texte sous « Nos marques »
function plus(){const g=document.querySelector('#marques .grid');if(!g||document.querySelector('#ukplus'))return;
 g.insertAdjacentHTML('afterend','<div id="ukplus" style="text-align:center;margin-top:24px"><p style="font-weight:800;margin-bottom:12px">Et bien d’autres marques à découvrir</p><a href="#nos-marques" style="display:inline-block;background:var(--grad,var(--a));color:#FFFFFF;border-radius:30px;padding:12px 24px;font-weight:800">Voir plus de modèles →</a></div>')}
function listes(){const app=document.querySelector('#app'),g=app?.querySelector('.plist'),deja=app?.querySelector('#bloc-liste');
  if(!location.hash.startsWith('#c-')||!g){deja?.remove();return}
  let n=deja;const sec=g.closest('#app>*')||g;if(!n){n=document.createElement('div');n.id='bloc-liste';n.append(bloc('messages','l-messages'),bloc('commandes','l-commandes'))}
  if(sec.nextElementSibling!==n)sec.after(n)}
let tL;const relister=()=>{cancelAnimationFrame(tL);tL=requestAnimationFrame(listes)};
new MutationObserver(relister).observe(document.querySelector('#app'),{childList:true});
const old=render;render=function(){old();if(window.DEMARRAGE)return;open();plus();accueil();relister()};
addEventListener('hashchange',()=>{if(window.DEMARRAGE)return;open();relister()});if(!window.DEMARRAGE){open();plus();accueil();relister()}
})();
