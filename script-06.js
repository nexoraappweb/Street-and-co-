
/* ===== 1. Apparitions en cascade ===== */
const CALME=matchMedia('(prefers-reduced-motion:reduce)');
const FX={haut:{translate:'0 36px'},titre:{translate:'0 44px',scale:'.94',filter:'blur(7px)'},carte:{translate:'0 54px',scale:'.86',rotate:'2.5deg'},gauche:{translate:'-60px 0'},droite:{translate:'60px 0'},zoom:{scale:'.82'},pop:{translate:'0 12px',scale:'.4'}};
const CIBLES=[
['#app h2:not(.huge)','titre'],
['#app .row>:is(.card,.tt,.rev), #app .plist>.card','carte'],
['#app :is(.col,.brand)','zoom'],
['#app .mq, #histoire .grid>*, #app .pile>:is(details,.intro)','alterne'],
['#app :is(.puces>button,.liens>a), .v2 .tailles>button, .v2 .g4>span, #pied .rs>a','pop'],
['.v2 :is(.tete,.puce-l,.tk,.th2,.gift,.achat), #avis-produit','haut'],
['#app .hd>a, #app section:not(.hero)>:is(p,.btn,.tabs,.env,.news), #manifeste>a, #app .slide .over>*, #app .sai>a, #app .marq, #app .gal>figure, #pq, #app .bar','haut'],
['#app .box>*, #pied .pg>*, #pied :is(.bas,.retr)','haut']];
let ioApp,pageVue=null,arrivee=0;
function montrer(el,delay){
const fx=el.dataset.fx;el.classList.remove('att');
el.animate([{...FX[fx],opacity:0,offset:0}],{duration:fx=='pop'?500:750,delay,easing:fx=='titre'?'cubic-bezier(.2,.8,.2,1)':'cubic-bezier(.2,.9,.25,1.12)',fill:'backwards'});
if(el.matches('.plist>.card,.row>.card,.col,.brand,.mq')){
el.querySelector('.pic,:scope>div')?.animate([{clipPath:'inset(100% 0 0 0 round 16px)',offset:0},{clipPath:'inset(0 0 0 0 round 16px)'}],{duration:800,delay:delay+80,easing:'cubic-bezier(.7,0,.2,1)',fill:'backwards'});
el.querySelector('.promo')?.animate([{scale:0,offset:0}],{duration:450,delay:delay+520,easing:'cubic-bezier(.2,1.8,.4,1)',fill:'backwards'})}}
function animer(){
ioApp?.disconnect();ioVideo.disconnect();$$('#app video').forEach(v=>ioVideo.observe(v));
const h=location.hash;if(h!==pageVue){pageVue=h;arrivee=performance.now()}
collecter();
if(CALME.matches||h=='#admin')return;
const els=new Map();
CIBLES.forEach(([s,fx])=>$$(s).forEach(el=>{if(!els.has(el)&&el.type!='hidden'&&(el.childElementCount||el.textContent.trim()||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)))els.set(el,fx)}));
const neuf=performance.now()-arrivee<1600,bas=innerHeight;
/* toutes les lectures d’abord, puis les écritures */
const liste=[...els].filter(([el])=>neuf||el.getBoundingClientRect().top>=bas);
els.forEach((fx,el)=>fx=='titre'&&el.classList.add('souligne'));
liste.forEach(([el,fx])=>{el.dataset.fx=fx=='alterne'?([...el.parentElement.children].indexOf(el)%2?'droite':'gauche'):fx;el.classList.add('att')});
const io=ioApp=new IntersectionObserver(es=>{let n=0;es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);montrer(x.target,Math.min(n++,8)*70)})},{rootMargin:'0px 0px -24px'});
const lancer=()=>{if(ioApp===io)liste.forEach(([el])=>io.observe(el))};
const attente=1100-performance.now();attente>0?setTimeout(lancer,attente):lancer()}

/* ===== 2. Effets liés au doigt ===== */
let par=[],sai=[],mots=[],manif=null,photo=null,prevu=false;
const borne=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const prog=document.createElement('div');prog.id='prog';prog.setAttribute('aria-hidden','true');document.body.append(prog);
function collecter(){
const non=CALME.matches||location.hash=='#admin';
par=non?[]:$$('#app :is(.col,.brand,#histoire) .pic>:is(img,video), #app .sai>a>:is(img,video), #app .slide>.bgm>*');
sai=non?[]:$$('#app .sai>a');
photo=non?null:$('.fiche.v2 .photos');
manif=null;mots=[];
const t=$$('#manifeste>p')[1];
if(t&&!non){manif=$('#manifeste');
if(!t.querySelector('.mot')){const parts=t.textContent.split(/(\s+)/);t.textContent='';parts.forEach(m=>{const n=document.createTextNode(m);n._tr=m;if(!m.trim())return t.append(n);const s=document.createElement('span');s.className='mot';s.append(n);t.append(s)})}
mots=[...t.querySelectorAll('.mot')]}
demander()}
function peindre(){
prevu=false;
const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh,mobile=innerWidth<800;
const rp=par.map(el=>el.parentElement.getBoundingClientRect()),rs=sai.map(a=>({t:a.getBoundingClientRect().top,h:a.offsetHeight})),rm=manif?.getBoundingClientRect();
prog.style.scale=`${max>0?borne(y/max):0} 1`;
$('#head').classList.toggle('colle',y>10);
/* profondeur sur les photos */
par.forEach((el,i)=>{const r=rp[i];if(r.bottom<0||r.top>vh)return;
if(el.parentElement.classList.contains('entier')){el.style.translate=el.style.scale='';return}
el.style.scale='1.14';el.style.translate=`0 ${(-6*borne((r.top+r.height/2-vh/2)/((vh+r.height)/2),-1,1)).toFixed(2)}%`});
/* affiches qui reculent quand la suivante arrive */
sai.forEach((a,i)=>{const n=rs[i+1],c=mobile&&n?borne((rs[i].t+rs[i].h-n.t)/rs[i].h):0;a.style.scale=c?(1-.09*c).toFixed(3):'';a.style.setProperty('--ombre',(.55*c).toFixed(3))});
if(photo){const c=mobile?borne(y/420):0;photo.style.scale=(1-.08*c).toFixed(3);photo.style.opacity=(1-.4*c).toFixed(3)}
/* phrase qui s’allume mot par mot */
if(rm&&rm.top<vh+100&&rm.bottom>-100){const p=y>=max-4?1:borne((vh*.92-rm.top)/(vh*.5));
mots.forEach((s,k)=>s.style.opacity=borne(p*(mots.length+2)-k,.15).toFixed(2));
const g=manif.querySelector('.huge');if(g)g.style.scale=(.78+.22*p).toFixed(3)}}
function demander(){if(!prevu){prevu=true;requestAnimationFrame(peindre)}}
addEventListener('scroll',demander,{passive:true});addEventListener('resize',demander);
document.addEventListener('load',demander,true);

/* ===== 3. Vidéos en pause hors écran (défilement plus fluide) ===== */
const ioVideo=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting})=>{
if(!isIntersecting){if(!v.paused){v.pause();v.dataset.pause=1}}
else if(v.dataset.pause){delete v.dataset.pause;v.play().catch(()=>{})}}),{threshold:.1});

let prochain=0;
const draw5=draw;
draw=function(){draw5();cancelAnimationFrame(prochain);prochain=requestAnimationFrame(animer)};
render();
