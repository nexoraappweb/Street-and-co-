
/* ================= Infos, textes et pages (modifiables dans l’admin) ================= */
const INFOS={societe:'',forme:'',adresse:'',siret:'',tva:'',responsable:'',email:'',telephone:'',hebergeur:'',zone:'',delai_livraison:'',frais_livraison:'',paiement:'',retour_jours:'14',frais_retour:'à la charge du client',mediateur:''};
const INFO_L={societe:'nom de l’entreprise',forme:'statut juridique',adresse:'adresse',siret:'SIRET',tva:'mention TVA',responsable:'responsable de publication',email:'email',telephone:'téléphone',hebergeur:'hébergeur',zone:'zones livrées',delai_livraison:'délai de livraison',frais_livraison:'frais de livraison',paiement:'moyens de paiement',retour_jours:'délai de retour',frais_retour:'frais de retour',mediateur:'médiateur'};
const TXT={
fiche_livraison:'Livraison : {delai_livraison}. Frais : {frais_livraison}.',
fiche_retours:'{retour_jours} jours après réception pour changer d’avis. Frais de retour : {frais_retour}.',
guide_chaussures:'Pose ton pied à plat sur une feuille et mesure du talon au plus long orteil.\nRepères indicatifs : 36 ≈ 22,5 cm · 38 ≈ 24 cm · 40 ≈ 25 cm · 42 ≈ 26,5 cm · 44 ≈ 28 cm.\nLes tailles varient selon les marques : entre deux, prends la plus grande.',
guide_vetements:'Compare avec un vêtement qui te va bien, posé à plat : largeur sous les bras, longueur et manches.\nEntre deux tailles, prends la plus grande pour une coupe ample.',
intro_contact:'Une question sur une taille, une commande ou un retour ? Écris-nous.',
intro_suivi:'Entre le numéro affiché à la fin de ta commande (il commence par CMD). Le suivi fonctionne sur l’appareil qui a servi à commander.',
intro_retractation:'Ce formulaire sert à annuler un achat dans les {retour_jours} jours suivant sa réception, sans donner de raison.',
vide_categorie:'Cette sélection arrive bientôt. En attendant, regarde nos best-sellers.'};
const PAGES={
'mentions-legales':`## Éditeur du site
{boutique} est édité par {societe} ({forme}).
Adresse : {adresse}
SIRET : {siret}
TVA : {tva}
## Contact
Email : {email}
Téléphone : {telephone}
Responsable de la publication : {responsable}
## Hébergement
{hebergeur}
## Propriété intellectuelle
Les textes, photos, vidéos et éléments graphiques du site ne peuvent pas être réutilisés sans autorisation. Les marques citées appartiennent à leurs propriétaires.`,
cgv:`Ces conditions s’appliquent aux commandes passées par un consommateur sur {boutique}, exploité par {societe}, {adresse}, SIRET {siret}.
## 1. Produits
Les caractéristiques essentielles de chaque article (marque, tailles, prix) figurent sur sa fiche. Les commandes sont acceptées dans la limite des stocks disponibles.
## 2. Prix
Les prix sont en euros, toutes taxes comprises. Frais de livraison : {frais_livraison}. Le montant total est indiqué avant la validation. Les codes promo valent pendant la durée de l’offre annoncée.
## 3. Commande
Le client choisit ses articles et tailles, vérifie le récapitulatif, saisit son adresse puis confirme. La commande est définitive après confirmation par la boutique.
## 4. Paiement
Moyens de paiement acceptés : {paiement}.
## 5. Livraison
Zones livrées : {zone}. Délai : {delai_livraison}. En cas de retard, et après une mise en demeure restée sans effet dans un délai supplémentaire raisonnable, le client peut annuler la commande et être remboursé (art. L216-6 du Code de la consommation). Les risques sont transférés au client à la réception du colis.
## 6. Droit de rétractation
Le client dispose de {retour_jours} jours à compter de la réception pour se rétracter sans motif, via la page « Renoncer au contrat ici » ou par écrit à {email}. Il renvoie les articles dans les 14 jours suivant sa demande. Frais de retour : {frais_retour}. Le remboursement, frais de livraison standard inclus, intervient dans les 14 jours suivant la demande ; il peut être différé jusqu’à réception des articles ou d’une preuve d’expédition. Sont exclus les articles personnalisés et les articles descellés qui ne peuvent être repris pour des raisons d’hygiène.
## 7. Garanties légales
Le client bénéficie gratuitement de la garantie légale de conformité pendant 2 ans à compter de la livraison (art. L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (art. 1641 et suivants du Code civil), à exercer dans les 2 ans suivant la découverte du défaut.
## 8. Article offert
À partir du seuil annoncé sur le site ({seuil}), l’article offert ({cadeau}) est ajouté à la commande, dans la limite des stocks.
## 9. Réclamations et médiation
Toute réclamation peut être adressée à {email}. Si elle n’est pas résolue, le client peut saisir gratuitement le médiateur de la consommation : {mediateur}.
## 10. Droit applicable
Ces conditions sont soumises au droit français.`,
confidentialite:`## Responsable des données
{societe}, {adresse}. Contact : {email}.
## Données collectées
Nom, email, téléphone, adresse de livraison et détail des commandes.
## Pourquoi
- Préparer et livrer les commandes, gérer les retours (exécution du contrat)
- Tenir la comptabilité (obligation légale)
- Envoyer des offres, uniquement avec votre accord
## Durée de conservation
Les pièces comptables sont conservées 10 ans. Les données utilisées pour la prospection sont supprimées 3 ans après le dernier contact.
## Destinataires
L’équipe de la boutique et les prestataires nécessaires à la commande (transport, paiement, hébergement). Un message envoyé par WhatsApp passe aussi par ce service.
## Sur votre appareil
Le site enregistre dans votre navigateur le panier, la langue, le compte et l’historique des commandes. Vider les données du navigateur les efface. Les polices et icônes viennent de services externes (Google Fonts, cdnjs), qui reçoivent alors votre adresse IP.
## Vos droits
Accès, rectification, effacement, limitation, opposition et portabilité : écrivez à {email}. Vous pouvez aussi saisir la CNIL (cnil.fr).`,
livraison:`## Délais
Ta commande arrive sous : {delai_livraison}.
## Zones livrées
{zone}
## Frais de livraison
{frais_livraison}
## Suivi
Garde ton numéro de commande (CMD…) et saisis-le sur la page « Suivre ma commande ».
## Un souci avec ton colis ?
Colis abîmé ou incomplet : prends des photos et contacte-nous dès la réception à {email}.`,
remboursement:`## Tu as {retour_jours} jours
À partir de la réception, tu peux changer d’avis sans donner de raison.
## Comment faire
- Remplis le formulaire « Renoncer au contrat ici » ou écris à {email}
- Renvoie les articles, complets et en bon état, dans les 14 jours
- Frais de retour : {frais_retour}
## Quand es-tu remboursé ?
Dans les 14 jours suivant ta demande, sur le moyen de paiement utilisé. Le remboursement peut attendre la réception du colis ou ta preuve d’envoi.
## Article défectueux
La garantie légale de conformité dure 2 ans : contacte-nous avec une photo.`};
const FAQ=[
['Quels sont les délais de livraison ?','Délai : {delai_livraison}. Zones livrées : {zone}.'],
['Comment faire un retour ?','Tu as {retour_jours} jours après réception. Utilise « Renoncer au contrat ici » en bas du site ou écris à {email}.'],
['Comment suivre ma commande ?','Saisis ton numéro CMD sur la page « Suivre ma commande », depuis l’appareil qui a servi à commander.'],
['Comment choisir ma taille ?','Ouvre « Guide des tailles » sur la fiche produit. En cas de doute, écris-nous avant de commander.'],
['Comment obtenir l’article offert ?','{cadeau} dès {seuil} dans ton panier. La barre de progression indique ce qu’il te reste.'],
['Quels moyens de paiement acceptez-vous ?','{paiement}'],
['Comment vous contacter ?','Par la page Contact, ou à {email}.']].map(([question,reponse])=>({question,reponse}));
const DESC={'Chaussures':'Une paire streetwear facile à porter tous les jours, avec un jean, un cargo ou un jogging.','Doudounes & Vestes':'La pièce à enfiler par-dessus ta tenue quand les températures baissent.','Vêtements':'Un basique à porter seul ou en superposition.','Lacets & Chaussettes':'Le détail qui termine la tenue.'};

function remplir(){
D.infos={...INFOS,...D.infos};D.pagesTxt={...TXT,...D.pagesTxt};D.panier.offert??={image:''};D.panier.couleurs??=[];D.panier.montantCadeau??=150;
D.produits.forEach(p=>{if(p.description=='Décrivez votre produit ici.')p.description=DESC[p.categorie]||'Un article de notre sélection streetwear.'});
if(D.rempli)return;D.rempli=1;
D.pages.forEach(g=>{const k=slug(g.nom);if(PAGES[k]&&(!g.contenu||g.contenu=='Texte à compléter.'))g.contenu=PAGES[k]});
if(D.faq.every(f=>!f.reponse||f.reponse=='À compléter.'))D.faq=structuredClone(FAQ)}
const compl0=compl;compl=function(){compl0();remplir()};

const val=k=>{const g=D.panier;
if(k=='boutique')return D.general.nom;
if(k=='cadeau')return g.cadeau||'L’article offert';
if(k=='seuil')return +g.montantCadeau>0?eur(+g.montantCadeau):g.articlesPourCadeau+' articles';
if(!(k in INFOS))return undefined;
return String(D.infos[k]||(['adresse','email','telephone'].includes(k)?D.pied?.[k]:'')||'').trim()};
const jet=s=>e(s).replace(/\{(\w+)\}/g,(m,k)=>{const v=val(k);return v===undefined?m:v?e(v):`<mark class="manque">à compléter : ${e(INFO_L[k])}</mark>`});
function mise(t){let out='',ul=false;for(const ligne of String(t||'').split('\n')){const s=ligne.trim();
if(s.startsWith('- ')){if(!ul){out+='<ul>';ul=true}out+=`<li>${jet(s.slice(2))}</li>`;continue}
if(ul){out+='</ul>';ul=false}if(s)out+=s.startsWith('## ')?`<h3>${jet(s.slice(3))}</h3>`:`<p>${jet(s)}</p>`}
return out+(ul?'</ul>':'')}
function replis(t){const[debut,...parts]=String(t||'').split(/^## /m);
return `<div class="pile">${debut.trim()?`<div class="intro">${mise(debut)}</div>`:''}${parts.map((p,k)=>{const[titre,...corps]=p.split('\n');return `<details class="ac" ${k?'':'open data-o'}><summary>${jet(titre)}</summary><div>${mise(corps.join('\n'))}</div></details>`}).join('')}</div>`}
const autres=ici=>`<div class="liens">${D.pages.filter(g=>g!=ici).map(g=>`<a href="#p-${slug(g.nom)}">${e(g.nom)}</a>`).join('')}<a href="#faq">FAQ</a><a href="#contact">Contact</a></div>`;
const sugg=()=>`<section class="reco"><h2>${e(D.titres.meilleures)}</h2>${row(D.produits.filter(p=>p.bestseller).slice(0,8).map(card).join(''))}</section>`;
const mailBoutique=()=>val('email');
function contacts(){const t=[];
if(D.general.whatsapp)t.push(`<a href="${e(waLink('Bonjour'))}" target="_blank" rel="noopener">WhatsApp</a>`);
if(val('email'))t.push(`<a href="mailto:${e(val('email'))}"><i>✉️</i>${e(val('email'))}</a>`);
if(val('telephone'))t.push(`<a href="tel:${e(val('telephone'))}">${e(val('telephone'))}</a>`);
if(D.pied?.horaires)t.push(`<span>${e(D.pied.horaires)}</span>`);
return t.length?`<div class="tuiles">${t.join('')}</div>`:''}

const page1=page;
page=function(h){
const T=D.pagesTxt;
const g=D.pages.find(x=>'p-'+slug(x.nom)==h);
if(g)return `<section class="txt"><h2>${e(g.nom)}</h2>${replis(g.contenu||'Page en cours de rédaction.')}${autres(g)}</section>`;
if(h=='faq')return `<section class="txt"><h2>FAQ</h2><div class="pile">${D.faq.map(f=>`<details class="ac" name="faq"><summary>${e(f.question)}</summary><div>${mise(f.reponse)}</div></details>`).join('')}</div>${autres()}</section>`;
if(h=='contact')return box('Contact',mise(T.intro_contact)+contacts()+inp('nom2','Nom')+inp('mail','Email','','email')+`<textarea id="mes" rows="4" placeholder="Message" aria-label="Message"></textarea>${!D.general.whatsapp&&mailBoutique()?'<button class="wide" data-r="mail">Envoyer par email</button>':'<button class="wide" data-act="send">Envoyer par WhatsApp</button>'}<p id="err" role="alert"></p>`);
if(h=='suivi')return box('Suivre ma commande',mise(T.intro_suivi)+inp('num','Numéro de commande (CMD…)',last)+'<button class="wide" data-act="track">Suivre</button><div id="found" role="status"></div>');
if(h=='retractation')return box('Renoncer au contrat ici',mise(T.intro_retractation)+inp('r-nom','Nom complet',users[me]?.nom)+inp('r-mail','Email',me&&users[me]&&me!='invite'?me:'','email')+inp('r-cmd','Numéro de commande (CMD…)',last)+'<textarea id="r-art" rows="2" placeholder="Articles concernés (vide = toute la commande)" aria-label="Articles concernés"></textarea><button class="wide" data-r="retract">Confirmer la rétractation</button><p id="r-err" role="alert"></p>');
if(h=='panier'&&!cart.length)return page1(h)+sugg();
if(h.startsWith('c-')){const k=h.slice(2),m=D.menu.find(m=>'c-'+slug(m.nom)==h);
if(!(m&&m.sous.length)&&k!='tout'&&!D.produits.some(p=>[p.categorie,p.categorie+' '+p.marque,p.marque].map(slug).includes(k)))
return `<section class="center pg2"><h2>${e(k.replace(/-/g,' '))}</h2>${mise(T.vide_categorie)}<a class="btn" href="#c-tout">Tout voir</a></section>`+sugg()}
return page1(h)};

document.addEventListener('click',ev=>{const b=ev.target.closest('[data-r]');if(!b)return;
if(b.dataset.r=='mail'){const m=$('#mes').value.trim();if(!m){$('#err').textContent='Écris ton message.';return}
location.href=`mailto:${mailBoutique()}?subject=${encodeURIComponent('Message depuis '+D.general.nom)}&body=${encodeURIComponent(`${m}\n\n${$('#nom2').value} (${$('#mail').value})`)}`;return}
const nom=$('#r-nom').value.trim(),mail=$('#r-mail').value.trim(),num=$('#r-cmd').value.trim(),art=$('#r-art').value.trim(),out=$('#r-err');
if(!nom||!mail.includes('@')||!num){out.textContent='Remplis ton nom, ton email et ton numéro de commande.';return}
const msg2=`Je me rétracte du contrat.\nCommande : ${num}\nArticles : ${art||'toute la commande'}\nNom : ${nom}\nEmail pour l’accusé de réception : ${mail}\nDate : ${new Date().toLocaleString('fr')}`;
if(mailBoutique())location.href=`mailto:${mailBoutique()}?subject=${encodeURIComponent('Rétractation '+num)}&body=${encodeURIComponent(msg2)}`;
else if(D.general.whatsapp)window.open(waLink(msg2),'_blank');
else{out.textContent='Envoi pas encore disponible : la boutique doit d’abord renseigner son email.';return}
out.textContent='Envoie le message qui vient de s’ouvrir : ta demande n’est transmise qu’à ce moment-là. Garde-en une copie.'});

/* ================= Barre article offert ================= */
Object.entries({
'Guide des tailles':'Size guide|Guía de tallas|Größentabelle|Guida alle taglie|Maattabel|Guia de tamanhos|دليل المقاسات',
'Avec cet article, plus que {n} pour : {x}':'With this item, {n} to go for: {x}|Con este artículo, faltan {n} para: {x}|Mit diesem Artikel noch {n} für: {x}|Con questo articolo mancano {n} per: {x}|Met dit artikel nog {n} voor: {x}|Com este artigo faltam {n} para: {x}|مع هذه القطعة بقي {n} للحصول على: {x}',
'Dans ton panier : {a} sur {b}':'In your cart: {a} of {b}|En tu cesta: {a} de {b}|Im Warenkorb: {a} von {b}|Nel carrello: {a} su {b}|In je winkelwagen: {a} van {b}|No carrinho: {a} de {b}|في سلتك: {a} من {b}',
'Tout lire':'Read all|Leer todo|Alles lesen|Leggi tutto|Alles lezen|Ler tudo|اقرأ الكل',
'Offert':'Free|Gratis|Gratis|In omaggio|Gratis|Grátis|مجاناً',
'Choisis ta couleur':'Choose your colour|Elige tu color|Wähle deine Farbe|Scegli il colore|Kies je kleur|Escolhe a tua cor|اختر لونك',
'Choisis la couleur de ton cadeau.':'Choose the colour of your free gift.|Elige el color de tu regalo.|Wähle die Farbe deines Geschenks.|Scegli il colore del tuo regalo.|Kies de kleur van je cadeau.|Escolhe a cor da tua oferta.|اختر لون هديتك.',
'Renoncer au contrat ici':'Withdraw from the contract here|Desistir del contrato aquí|Vertrag hier widerrufen|Recedi dal contratto qui|Herroep de overeenkomst hier|Rescindir o contrato aqui|التراجع عن العقد هنا'
}).forEach(([k,v])=>TRAD[norm(k)]=v.split('|'));

barre=function(prix){const c=etatCadeau();if(!c)return '';
const plus=prix==null?0:c.euro?prix:1,ok=c.v>=c.but,x=e(trad(D.panier.cadeau)),f=n=>c.euro?eur(n):n;
const apres=Math.min(100,(c.v+plus)/c.but*100),reste=Math.round((c.but-c.v-plus)*100)/100;
const t=ok?tf('{x} débloqué',{x}):plus?(reste<=0?tf('Cet article débloque : {x}',{x}):c.euro?tf('Avec cet article, plus que {n} pour : {x}',{n:eur(reste),x}):reste?tf('Plus que {n} article(s) pour : {x}',{n:reste,x}):''):c.euro?tf('Plus que {n} pour : {x}',{n:eur(c.but-c.v),x}):tf('Plus que {n} article(s) pour : {x}',{n:c.but-c.v,x});
const img=ok&&choixKdo()?.image||D.panier.offert?.image,de=Math.min(kdoAvant,c.p);
return `<div class="gift${ok?' ok':''}"><div class="g-top"><span class="g-ico">${img?media(img):''}</span><span class="g-txt"><b>${t}</b><small>${tf('Dans ton panier : {a} sur {b}',{a:f(c.v),b:f(c.but)})}</small></span><span class="g-pct">${Math.floor(prix==null?c.p:apres)}%</span></div><div class="g-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.floor(c.p)}">${plus&&!ok?`<i class="g-sim" style="--w:${apres}%;--de:${c.p}%"></i>`:''}<i class="g-fill" style="--w:${c.p}%;--de:${de}%"></i></div><div class="g-ech"><span>${f(0)}</span><span>${f(c.but)}</span></div></div>`};
const panier1=cartHTML;cartHTML=function(){const h=panier1();return cart.length?h:barre()+h};

function confettis(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
for(let k=0;k<44;k++){const s=document.createElement('i');s.className='conf';s.style.cssText=`left:${Math.random()*100}vw;background:${['#CA0808','#CA0808','#FFFFFF','#FFFFFF','#FFFFFF'][k%5]}`;document.body.append(s);
s.animate([{transform:'translateY(-20px)'},{transform:`translate(${(Math.random()-.5)*160}px,105vh) rotate(${Math.random()*900}deg)`}],{duration:1500+Math.random()*1200,easing:'cubic-bezier(.2,.4,.6,1)'}).onfinish=()=>s.remove()}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-add],[data-wa],[data-line]');if(!b)return;
const z=$('#size'),t=$('.fiche .tailles');
if(!b.dataset.line&&z&&!z.value&&t){t.classList.remove('secoue');void t.offsetWidth;t.classList.add('secoue')}
const avant=etatCadeau()?.p>=100;setTimeout(()=>{if(!avant&&cart.length&&etatCadeau()?.p>=100)void 0},60)},true);

/* ================= Nouvelle fiche produit ================= */
product=function(i){
const x=D.produits[i];if(!x)return wrap('Produit introuvable','');
const tailles=(x.tailles||'').split(',').map(v=>v.trim()).filter(Boolean),imgs=[x.image,x.image2,...(x.photos||[])].filter(Boolean),av=avisDe(x.nom),moy=moyenne(av),stk=stockDe(x),fini=stk===0,pct=x.ancien>x.prix?Math.round(100-x.prix/x.ancien*100):0,g=D.panier,dep=depart(),T=D.pagesTxt,c=etatCadeau();
const photos=[...new Set((D.avisProduits||[]).filter(a=>a.produit==x.nom).map(a=>a.image).filter(Boolean))];
const acc=(ico,titre,corps,extra='')=>corps?`<details class="ac" name="fa" ${extra}><summary><span>${ico}</span>${titre}</summary><div>${corps}</div></details>`:'';
const lire=p=>`<p><a class="lire" href="#p-${p}">${tf('Tout lire')}</a></p>`;
const chips=(fini?`<span class="rouge">${tf('Épuisé')}</span>`:stk===null?'':stk<=5?`<span class="rouge">${tf('Plus que {n} en stock !',{n:stk})}</span>`:`<span class="vert">${tf('En stock, prêt à partir')}</span>`)+(!fini&&dep?`<span data-depart>${dep}</span>`:'');
return `<section class="fiche v2"><div class="pd">
<div><div class="photos"><div class="badges">${pct?`<span class="bdg hot">-${pct}%</span>`:''}${x.bestseller?`<span class="bdg top">${tf('Best-seller')}</span>`:''}</div><div class="gal2">${imgs.length?imgs.map(v=>pic(v,x.nom)).join(''):pic('',x.nom)}</div>${imgs.length>1?`<div class="dots">${imgs.map((v,k)=>`<button data-img="${k}" class="${k?'':'on'}" aria-label="Photo ${k+1}">${isV(v)?'▶':media(v)}</button>`).join('')}</div>`:''}</div></div>
<div>
<div class="tete"><div><small class="marque">${e(x.marque)}</small><h1>${e(x.nom)}</h1><a class="noteg" data-scroll="avis-produit" ${av.length?'':'hidden'}>${av.length?`<span class="etoiles">${etoiles(moy)}</span> <b>${un(moy)}/5</b> · ${tf('{n} avis',{n:av.length})}`:`✍️ ${tf('Sois le premier à donner ton avis')}`}</a></div><div class="prix"><b>${eur(x.prix)}</b>${pct?`<s>${eur(x.ancien)}</s>`:''}</div></div>
<div class="puce-l">${chips}</div>
${codeActif()&&!fini?`<div class="tk"><div><b>${tf('-{n} % en plus avec le code',{n:+g.remisePourcent})}</b>${g.finOffre?`<div class="cd">${tf('Fin dans')} <span data-end="${e(g.finOffre)}"></span></div>`:''}</div><button data-act="copy">${e(g.code)} ⧉</button></div>`:''}
${tailles.length?`<div class="th2"><h4>${tf('Taille')}</h4><button data-guide>${tf('Guide des tailles')}</button></div><input type="hidden" id="size"><div class="tailles">${tailles.map(v=>`<button class="line sz" data-size="${e(v)}">${e(v)}</button>`).join('')}</div>`:''}
${fini?'':barre(x.prix)}
<div class="achat">${fini?`<button class="cta off" disabled>${tf('Épuisé')}</button>`:`<button class="cta" data-add="${i}">${tf('Ajouter au panier')}</button>`}${D.general.whatsapp?`<button class="cta wab" data-wa="${i}">${fini?tf('Demander le retour en stock'):'WhatsApp'}</button>`:''}</div>
<div class="pile">${acc('ℹ️',tf('Informations'),'<dl class="info-p">'+[['Marque',x.marque],['Catégorie',x.categorie],['Couleur',x.coloris],['Matière',x.matiere],['Tailles',tailles.length>1?tailles[0]+' à '+tailles.at(-1):tailles[0]],['Disponibilité',fini?'Épuisé':stk===null?'':'En stock'],['Livraison',val('delai_livraison')],['Retours',val('retour_jours')?val('retour_jours')+' jours':'']].filter(r=>r[1]).map(r=>`<div><dt>${tf(r[0])}</dt><dd>${e(r[1])}</dd></div>`).join('')+'</dl>','open data-o')}${acc('',tf('Description'),x.description?`<p style="white-space:pre-line">${e(x.description)}</p>`:'')}${tailles.length?acc('',tf('Guide des tailles'),mise(x.categorie=='Chaussures'?T.guide_chaussures:T.guide_vetements),'id="guide"'):''}${acc('',tf('Livraison'),mise(T.fiche_livraison)+lire('livraison'))}${acc('↩️',tf('Retours'),mise(T.fiche_retours)+lire('remboursement'))}</div>
</div></div></section>
${av.length||photos.length||D.general.whatsapp?`<details class="ac reveal${av.length?'':' vide'}" id="avis-produit" ${av.length||photos.length?'open data-o':''}><summary><span>${av.length?'':'✍️'}</span>${av.length?tf('Avis sur ce produit')+' <b>'+un(moy)+'/5 · '+av.length+'</b>':tf('Donner mon avis')}</summary><div>
${photos.length?`<div class="ph"><div class="phs">${photos.map(v=>`<div class="pic">${media(v)}</div>`).join('')}</div></div>`:''}
${av.length?`<div class="avr">${av.map(a=>`<div><span class="etoiles">${etoiles(noteDe(a))}</span><p>${e(a.texte)}</p><b>${e(a.auteur)}</b></div>`).join('')}</div><small>${tf('Avis reçus de nos clients et publiés par la boutique.')}</small>`:''}
${D.general.whatsapp?`<details class="donner" ${av.length?'':'open data-o'}><summary>✍️ ${tf('Donner mon avis')}</summary><div class="pick">${[1,2,3,4,5].map(n=>`<button data-star="${n}" class="on" aria-label="${n}/5">★</button>`).join('')}</div>${inp('av-nom',tf('Ton prénom'))}<textarea id="av-txt" rows="3" placeholder="${tf('Ton avis')}"></textarea><button class="cta wab" data-avis="${i}">${tf('Envoyer par WhatsApp')}</button><p id="av-err" role="alert"></p></details>`:''}
</div></details>`:''}
${fini?'':`<div class="buybar">${c?`<i class="bl${c.p>=100?' ok':''}" style="width:${c.p}%"></i>`:''}<div><small>${e(x.nom)}</small><b>${eur(x.prix)}</b></div><button data-add="${i}">${tf('Ajouter au panier')}</button></div>`}
<section class="reco reveal"><h2>${tf('Vous aimerez aussi')}</h2>${row(D.produits.filter(y=>y!=x&&y.categorie==x.categorie).map(card).join(''))}</section>`};

document.addEventListener('click',ev=>{
if(ev.target.closest('[data-guide]')){const g=$('#guide');if(g){g.open=true;g.scrollIntoView({block:'center',behavior:'smooth'})}}
if(ev.target.closest('[data-scroll="avis-produit"]')){const a=$('#avis-produit');if(a)a.open=true}});

/* ================= Admin ================= */
Object.assign(L,{infos:'Ces infos remplissent automatiquement tes pages',societe:'Nom de l’entreprise (ou ton nom et prénom)',forme:'Statut (auto-entrepreneur, SAS… avec capital si société)',siret:'SIRET (et RCS si inscrit)',tva:'N° de TVA, ou « TVA non applicable, art. 293 B du CGI »',responsable:'Responsable de la publication',hebergeur:'Hébergeur du site (nom, adresse, téléphone)',zone:'Zones livrées',delai_livraison:'Délai de livraison (ex : 3 à 5 jours ouvrés)',frais_livraison:'Frais de livraison',paiement:'Moyens de paiement acceptés',retour_jours:'Jours pour se rétracter (14 minimum)',frais_retour:'Frais de retour',mediateur:'Médiateur de la consommation (nom et site)',
pagesTxt:'Petits textes des pages',fiche_livraison:'Fiche produit : bloc « Livraison »',fiche_retours:'Fiche produit : bloc « Retours »',guide_chaussures:'Guide des tailles : chaussures',guide_vetements:'Guide des tailles : vêtements',intro_contact:'Page Contact',intro_suivi:'Page Suivre ma commande',intro_retractation:'Page Renoncer au contrat',vide_categorie:'Catégorie sans produit',offert:'Photo de l’article offert',couleurs:'Couleurs au choix pour le client',teinte:'Couleur de la pastille'});
NEW['panier.couleurs']={nom:'Nouvelle couleur',teinte:'#111111',image:''};
TABS.splice(1,0,['cadeau','Article offert','panier.cadeau panier.montantCadeau panier.articlesPourCadeau panier.offert.image panier.couleurs'],['infos','Mes infos','infos'],['textes','Textes','pagesTxt']);
const field3=field;
field=function(v,p,k,flat){
if(k=='teinte')return `<label>${e(L[k])}<input type="color" data-p="${p}" value="${e(v)}"></label>`;
if(/^(fiche_|guide_|intro_|vide_)/.test(k))return `<label>${e(L[k]||k)}<textarea rows="4" data-p="${p}">${e(v)}</textarea></label>`;
const h=field3(v,p,k,flat);return k=='contenu'?h.replace('<textarea ','<textarea rows="14" '):h};
const admin2=admin;
admin=function(){const h=admin2();let n='';
if(atab=='infos'){const m=Object.keys(INFOS).filter(k=>!val(k));n=m.length?`<p>⚠️ Il reste <b>${m.length}</b> info(s) à remplir : ${m.map(k=>e(INFO_L[k])).join(', ')}.</p>`:'<p>Toutes les infos sont remplies.</p>'}
if(atab=='faq'||atab=='textes')n='<p>Astuces : « ## Titre » crée un bloc repliable, « - » une puce. {email}, {delai_livraison}, {retour_jours}, {seuil}, {cadeau}… sont remplacés par tes infos.</p>';
if(atab=='cadeau')n='<p>Montant à atteindre dans le panier. Mets 0 pour compter le nombre d’articles à la place.</p><p>Couleurs : en bas, touche « + Ajouter » pour chaque couleur (nom, pastille et photo si tu veux). Sans couleur, aucun choix n’est demandé au client.</p>';
return n?h.replace('<div class="box">',()=>'<div class="box">'+n):h};

/* ================= Après affichage ================= */
let ici='';
const draw4=draw;
draw=function(){draw4();const h=location.hash;
document.body.classList.toggle('prod',h.startsWith('#produit-'));
if(h!=ici){$$('#app details').forEach(d=>d.open=d.hasAttribute('data-o'));ici=h}
const f=$('#pied');if(!f)return;
const large=matchMedia('(min-width:800px)').matches;
[...f.querySelectorAll('.pg>div:not(:first-child)')].forEach(d=>{const t=d.querySelector('h4');if(!t)return;const n=document.createElement('details'),s=document.createElement('summary');n.open=large;s.textContent=t.textContent;t.remove();n.append(s,...d.childNodes);d.replaceWith(n)});
f.querySelector('.bas')?.insertAdjacentHTML('beforebegin',`<a class="retr" href="#retractation">${tf('Renoncer au contrat ici')}</a>`)};
render();
