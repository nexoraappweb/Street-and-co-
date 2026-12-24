
(()=>{
/* ---- Traductions des nouveaux textes ---- */
Object.entries({
'Tes questions,':'Your questions,|Tus preguntas,|Deine Fragen,|Le tue domande,|Jouw vragen,|As tuas perguntas,|أسئلتك،',
'nos réponses.':'our answers.|nuestras respuestas.|unsere Antworten.|le nostre risposte.|onze antwoorden.|as nossas respostas.|وأجوبتنا.',
'Pointure, livraison, retours, paiement : tout ce qu’il faut savoir avant de recevoir ta commande.':'Sizing, delivery, returns, payment: everything to know before your order arrives.|Tallas, envío, devoluciones, pago: todo lo que debes saber antes de recibir tu pedido.|Größen, Versand, Rückgabe, Zahlung: alles Wichtige, bevor deine Bestellung ankommt.|Taglie, consegna, resi, pagamento: tutto da sapere prima di ricevere il tuo ordine.|Maten, levering, retour, betaling: alles wat je moet weten voor je bestelling er is.|Tamanhos, entrega, devoluções, pagamento: tudo o que saber antes de receberes a encomenda.|المقاسات والتوصيل والإرجاع والدفع: كل ما تحتاج معرفته قبل استلام طلبك.',
'Cherche une question (taille, retour…)':'Search a question (size, return…)|Busca una pregunta (talla, devolución…)|Frage suchen (Größe, Rückgabe…)|Cerca una domanda (taglia, reso…)|Zoek een vraag (maat, retour…)|Procura uma pergunta (tamanho, devolução…)|ابحث عن سؤال (المقاس، الإرجاع…)',
'Cherche une question':'Search a question|Busca una pregunta|Frage suchen|Cerca una domanda|Zoek een vraag|Procura uma pergunta|ابحث عن سؤال',
'Tailles':'Sizes|Tallas|Größen|Taglie|Maten|Tamanhos|المقاسات',
'Paiement':'Payment|Pago|Zahlung|Pagamento|Betaling|Pagamento|الدفع',
'Une autre question ?':'Another question?|¿Otra pregunta?|Noch eine Frage?|Un’altra domanda?|Nog een vraag?|Outra pergunta?|سؤال آخر؟',
'On te répond sur WhatsApp.':'We’ll answer on WhatsApp.|Te respondemos por WhatsApp.|Wir antworten auf WhatsApp.|Ti rispondiamo su WhatsApp.|We antwoorden via WhatsApp.|Respondemos no WhatsApp.|نجيبك على WhatsApp.',
'Écris-nous, on te répond.':'Write to us, we’ll reply.|Escríbenos y te respondemos.|Schreib uns, wir antworten.|Scrivici, ti rispondiamo.|Stuur ons een bericht, we antwoorden.|Escreve-nos, respondemos.|راسلنا وسنرد عليك.',
'Page contact':'Contact page|Página de contacto|Kontaktseite|Pagina contatti|Contactpagina|Página de contacto|صفحة الاتصال',
'Aucune question trouvée. Écris-nous, on te répond.':'No question found. Write to us, we’ll reply.|No hay resultados. Escríbenos.|Nichts gefunden. Schreib uns.|Nessuna domanda trovata. Scrivici.|Niets gevonden. Stuur ons een bericht.|Nada encontrado. Escreve-nos.|لا توجد نتائج. راسلنا.',
'Voir toutes les questions':'See all questions|Ver todas las preguntas|Alle Fragen ansehen|Vedi tutte le domande|Alle vragen bekijken|Ver todas as perguntas|عرض كل الأسئلة',
'Nos coups de cœur':'Our favourites|Nuestros favoritos|Unsere Lieblinge|I nostri preferiti|Onze favorieten|Os nossos favoritos|اختياراتنا المفضلة',
'Les pièces qu’on a envie de porter tout de suite.':'The pieces you’ll want to wear right away.|Las prendas que querrás ponerte ya.|Teile, die du sofort tragen willst.|I capi che vorrai indossare subito.|Items die je meteen wilt dragen.|As peças que vais querer usar já.|قطع ستود ارتداءها فوراً.',
'La boutique':'The shop|La tienda|Der Shop|Il negozio|De winkel|A loja|المتجر',
'Les plus demandés':'Most wanted|Los más pedidos|Sehr gefragt|I più richiesti|Meest gevraagd|Os mais procurados|الأكثر طلباً',
'Par marque':'By brand|Por marca|Nach Marke|Per marchio|Per merk|Por marca|حسب العلامة',
'La sélection':'The selection|La selección|Die Auswahl|La selezione|De selectie|A seleção|التشكيلة',
'Au fil des saisons':'Season by season|Cada temporada|Durch die Saisons|Stagione dopo stagione|Per seizoen|Estação a estação|عبر المواسم',
'Nos clients':'Our customers|Nuestros clientes|Unsere Kunden|I nostri clienti|Onze klanten|Os nossos clientes|عملاؤنا'
}).forEach(([k,v])=>TRAD[norm(k)]=v.split('|'));

/* ---- Réglages admin ---- */
DEF.sections.questions=true;D.sections.questions??=true;
if(!D.ordre.includes('questions'))D.ordre.splice(Math.max(0,D.ordre.indexOf('newsletter')),0,'questions');
const champs=()=>D.faq.forEach(f=>f.theme??='');champs();
NEW.faq={question:'Question',reponse:'Réponse',theme:''};
L.theme='Catégorie du filtre (vide = automatique)';
TABS.push(['questions','FAQ sur l’accueil','faq']);GR['Accueil'].push('questions');
const adminAvant=admin;admin=function(){champs();return adminAvant()};

/* ---- Construction de la FAQ ---- */
let cat='',cherche='',ouverte=null;
const THEMES=['Tailles','Livraison','Retours','Paiement','Commande'];
const simple=s=>String(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/’/g,"'").toLowerCase();
const theme=f=>{if(f.theme?.trim())return f.theme.trim();const s=simple(f.question);
return /taille|pointure/.test(s)?'Tailles':/retour|echang|retract|rembours/.test(s)?'Retours':/paiement|payer|paypal|klarna|carte bancaire/.test(s)?'Paiement':/livr|delai|colis|recois|recevoir|suivre|ou est/.test(s)?'Livraison':'Commande'};
const PAGES_LIEES={'Suivre ma commande':'suivi','page Contact':'contact','Renoncer au contrat ici':'retractation'};
const reponse=f=>mise(f.reponse).replace(/Suivre ma commande|page Contact|Renoncer au contrat ici/g,m=>`<a href="#${PAGES_LIEES[m]}">${m}</a>`);
const question=(f,i,n)=>{const on=ouverte===null?n==0:i==ouverte;return `<div class="fq-q an${on?' on':''}" data-fqt="${e(theme(f))}" data-fqi="${i}"><button type="button" class="fq-t" aria-expanded="${on}" aria-controls="fqa${i}"><i>${String(n+1).padStart(2,'0')}</i><b>${e(f.question)}</b><span class="fq-ic" aria-hidden="true"></span></button><div class="fq-a" id="fqa${i}"><div><div class="fq-txt">${reponse(f)}</div></div></div></div>`};
const entete=()=>`<div class="fq-eb an">FAQ</div><div class="fq-h" role="heading" aria-level="2"><span class="l"><span>Tes questions,</span></span><span class="l"><span>nos réponses.</span></span></div><p class="fq-sub an">Pointure, livraison, retours, paiement : tout ce qu’il faut savoir avant de recevoir ta commande.</p>`;
function pageFaq(){
const l=D.faq,filtres=[['','Tout',l.length],...[...new Set([...THEMES,...l.map(theme)])].map(t=>[t,t,l.filter(f=>theme(f)==t).length]).filter(x=>x[2])];
const wa=D.general.whatsapp.replace(/\D/g,'');
return `<section class="fqx"><div class="fq-in">${entete()}
<label class="fq-s an"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="fq-s" type="search" autocomplete="off" placeholder="Cherche une question (taille, retour…)" aria-label="Cherche une question" value="${e(cherche)}"></label>
<div class="fq-chips">${filtres.map(([v,t,n])=>`<button type="button" class="an" data-fqc="${e(v)}" aria-pressed="${v==cat}">${e(t)} <span>${n}</span></button>`).join('')}</div>
<div class="fq-help an"><b>Une autre question ?</b><p>${wa?'On te répond sur WhatsApp.':'Écris-nous, on te répond.'}</p><div>${wa?`<a class="fq-wa" target="_blank" rel="noopener" href="${e(waLink('Bonjour, j’ai une question.'))}">WhatsApp</a>`:''}<a href="#contact">Page contact</a></div></div>
<div class="fq-list">${l.map((f,i)=>question(f,i,i)).join('')}</div>
<p class="fq-vide" hidden>Aucune question trouvée. Écris-nous, on te répond.</p></div></section>`}
/* Sur l’accueil : 4 questions, seulement celles dont la réponse est complète */
function accueilFaq(){
const l=D.faq.map((f,i)=>[f,i]).filter(([f])=>f.question&&f.reponse&&!mise(f.reponse).includes('class="manque"')).slice(0,4);
return l.length?`<section class="fqx fqh" id="questions"><div class="fq-in">${entete()}<div class="fq-list">${l.map(([f,i],n)=>question(f,i,n)).join('')}</div><a class="fq-all an" href="#faq">Voir toutes les questions</a></div></section>`:''}

const pageAvant=page;
page=function(h){
if(h=='faq')return pageFaq();
const html=pageAvant(h);
return D.sections.questions?html.replace('<section class="center soc">',m=>accueilFaq()+m):html};

/* ---- Recherche, filtres, ouverture ---- */
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function filtrerFaq(anime){
const s=$('.fqx:not(.fqh)');if(!s)return;const k=simple(cherche.trim());let n=0;
s.querySelectorAll('.fq-q').forEach(q=>{const ok=(!cat||q.dataset.fqt==cat)&&simple(q.textContent).includes(k);q.hidden=!ok;if(!ok)return;
if(anime){q.classList.remove('att');if(!calme())q.animate([{opacity:0,translate:'0 26px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}],{duration:450,delay:n*60,easing:'cubic-bezier(.2,.9,.3,1.15)',fill:'backwards'})}n++});
s.querySelector('.fq-vide').hidden=n>0;
s.querySelectorAll('[data-fqc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fqc==cat))}
document.addEventListener('input',ev=>{if(ev.target.id=='fq-s'){cherche=ev.target.value;filtrerFaq(true)}});
document.addEventListener('click',ev=>{
const c=ev.target.closest('[data-fqc]');if(c){cat=c.dataset.fqc;filtrerFaq(true);return}
const t=ev.target.closest('.fq-t');if(!t)return;const q=t.parentElement,ouvrir=!q.classList.contains('on');
q.parentElement.querySelectorAll('.fq-q').forEach(x=>{const on=x==q&&ouvrir;x.classList.toggle('on',on);x.firstElementChild.setAttribute('aria-expanded',on)});
ouverte=ouvrir?+q.dataset.fqi:-1;
if(ouvrir)setTimeout(()=>{if(q.getBoundingClientRect().top<90)q.scrollIntoView({behavior:'smooth'})},470)});

/* ---- Apparitions au défilement ---- */
let io,hashAnime=null,arrivee=0,image=0;
function animerFaq(){
io?.disconnect();
if(location.hash!==hashAnime){hashAnime=location.hash;arrivee=performance.now()}
if(calme())return;
const neuf=performance.now()-arrivee<1500,cibles=$$('.fqx .an, .fqx .fq-h').filter(el=>neuf||el.getBoundingClientRect().top>=innerHeight);
cibles.forEach(el=>el.classList.contains('fq-h')?el.closest('.fqx').classList.add('prep'):el.classList.add('att'));
const obs=io=new IntersectionObserver(es=>{let n=0;es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target;obs.unobserve(el);
if(el.classList.contains('fq-h')){el.closest('.fqx').classList.remove('prep');return}
el.classList.remove('att');
el.animate([{opacity:0,translate:'0 34px',scale:'.95'},{opacity:1,translate:'0 0',scale:'1'}],{duration:650,delay:Math.min(n++,9)*75,easing:'cubic-bezier(.2,.9,.25,1.12)',fill:'backwards'})})});
const lancer=()=>{if(io===obs)cibles.forEach(el=>obs.observe(el))};
setTimeout(lancer,Math.max(neuf?250:0,1100-performance.now()))}

/* Apparition des cartes « Coups de cœur » */
CIBLES.push(['#app .cdc>.card','carte']);

const drawAvant=draw;let hashVu=null;
draw=function(){
if(location.hash!==hashVu){hashVu=location.hash;cat=cherche='';ouverte=null}
drawAvant();document.body.classList.toggle('page-faq',location.hash=='#faq');filtrerFaq(false);
cancelAnimationFrame(image);image=requestAnimationFrame(animerFaq)};
render();
})();
