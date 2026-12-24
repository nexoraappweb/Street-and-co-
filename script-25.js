
(()=>{
const connues=[...new Set([...D.marques.map(m=>m.nom),...D.produits.map(p=>p.marque)])].filter(n=>n&&!/^Marque [A-Z]$/.test(n));
DEF.bm={bmTitre:'Les marques disponibles sur notre site',surAccueil:true,surProduits:true,bmListe:(connues.length>2?connues:['Burberry','Dior','Cartier','Canada Goose']).map(nom=>({nom,logo:''}))};
DEF.chiffres={chVisible:true,chListe:[['Abonnés','546'],['Vues','+1,2M'],['Clients','+4 500'],['Note','4.9★']].map(([nom,chiffre])=>({nom,chiffre}))};
D.bm??=structuredClone(DEF.bm);D.chiffres??=structuredClone(DEF.chiffres);
Object.assign(L,{bm:'Bandeau défilant des marques',bmTitre:'Titre',surAccueil:'Afficher sur l’accueil',surProduits:'Afficher sur les pages produits',bmListe:'Marques (logo facultatif, PNG transparent)',chiffres:'Chiffres dans la section TikTok',chVisible:'Afficher les chiffres',chListe:'Chiffres',chiffre:'Valeur'});
NEW['bm.bmListe']={nom:'Nouvelle marque',logo:''};
NEW['chiffres.chListe']={nom:'Libellé',chiffre:'0'};
Object.assign(L,{s_chiffre:'Nombre de colis expédiés (ex. 4 500)',s_chiffreNom:'Texte sous ce nombre (vide = COLIS EXPÉDIÉS)',s_delai:'Délai d’expédition (vide = 24-72 h)',s_delaiNom:'Texte sous le délai (vide = EXPÉDITION)'});
TABS.push(['bandeaux','Compteurs & marques','textes.s_chiffre textes.s_chiffreNom textes.s_delai textes.s_delaiNom chiffres bm']);GR['Accueil'].push('bandeaux');

function bandeau(){
const l=D.bm.bmListe.filter(m=>m.nom||m.logo);if(!l.length)return null;
const n=Math.ceil(10/l.length)*l.length;
const moitie=Array.from({length:n},(_,i)=>{const m=l[i%l.length];return `<span>${m.logo?media(m.logo,m.nom):e(m.nom)}</span>`}).join('');
const b=document.createElement('div');b.className='oh-bm';
b.innerHTML=`<p class="oh-t">${e(D.bm.bmTitre)}</p><div class="oh-piste" style="animation-duration:${n*2.6}s"><div>${moitie}</div><div aria-hidden="true">${moitie}</div></div>`;
return b}

const app=$('#app');
function poser(){
const h=location.hash,accueil=!h||h=='#accueil',liste=h.startsWith('#c-')&&app.querySelector('.plist');
if((accueil&&D.bm.surAccueil||liste&&D.bm.surProduits)&&!app.querySelector('.oh-bm')){
const b=bandeau(),repere=accueil&&(app.querySelector(':scope>.nav-r')||app.querySelector(':scope>#bannieres'));
if(b)repere?repere.after(b):app.prepend(b)}
const v=app.querySelector(':scope>#videos');
if(v&&D.chiffres.chVisible&&D.chiffres.chListe.length&&!v.querySelector('.oh-ch'))
v.insertAdjacentHTML('beforeend',`<div class="oh-ch">${D.chiffres.chListe.map(c=>`<div><b>${e(c.chiffre).replace('★','<i>★</i>')}</b><small>${e(c.nom)}</small></div>`).join('')}</div>`)}

let attente;
new MutationObserver(()=>{cancelAnimationFrame(attente);attente=requestAnimationFrame(poser)}).observe(app,{childList:true});
poser();
})();
