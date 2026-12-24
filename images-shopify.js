/* Images choisies dans Shopify (Personnaliser > Paramètres du thème > Images du site).
   Elles s’affichent à la place de celles de l’administration du site, sans les effacer :
   si une case est vide, l’image actuelle reste. */
(()=>{
const I=window.SHOP_IMG;if(!I)return;
let poses=[];
const poser=(o,k,v)=>{if(!o||!v||o[k]===v)return;poses.push({o,k,avant:o[k],v});o[k]=v};
const listes={};
function liste(cle,nom){
 const urls=(I[nom]||[]).filter(Boolean);if(!urls.length)return;
 D.extras||={};const actuelle=D.extras[cle];
 if(actuelle&&actuelle===listes[cle])return;
 listes[cle]=urls.map((u,i)=>({texte:'',...(actuelle||[])[i],media:u}));
 poser(D.extras,cle,listes[cle])}
function retirer(){
 for(const p of poses.reverse())if(p.o[p.k]===p.v){if(p.avant===undefined)delete p.o[p.k];else p.o[p.k]=p.avant}
 poses=[];for(const k in listes)delete listes[k]}
function appliquer(){
 /* L’administration travaille toujours sur les vraies données du site */
 if(location.hash=='#admin')return retirer();
 poser(D.general,'logo',I.logo);
 poser(D.histoire,'image',I.histoire);
 poser(D.panier?.offert,'image',I.offert);
 [['banniere','bannieres'],['collection','collections'],['saison','saisons'],['marque','marques']]
  .forEach(([nom,cle])=>(I[nom]||[]).forEach((u,i)=>poser(D[cle]?.[i],'image',u)));
 [['avis','avis'],['messages','message'],['commandes','commande'],['stock','stock'],['looks','look']]
  .forEach(([cle,nom])=>liste(cle,nom))}
const dessin=draw;draw=function(){appliquer();dessin()};
const garder=save;save=()=>{retirer();garder();appliquer()};
document.addEventListener('click',ev=>{if(ev.target.closest?.('[data-sc="pub"]')){retirer();setTimeout(appliquer)}},true);
appliquer();
})();
