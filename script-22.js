
{
const PIED=()=>D.pied||={piedTexte:D.textes.slogan||'',instagram:'',tiktokLien:''};
VUES();PIED();
Object.assign(L,{vOn:'Afficher ce bloc',vEmoji:'Emoji',vTitre:'Titre',vTexte1:'Phrase quand le nombre est 1',vTexte:'Phrase après le nombre',vNombre:'Nombre affiché',vChiffre:'Afficher la ligne avec le nombre',vSource:'Adresse de ton appli d’analyse (plus tard)',piedTexte:'Phrase de présentation',instagram:'Lien Instagram (https://…)',tiktokLien:'Lien TikTok (https://…)'});
TABS.push(['vues','Personnes qui regardent','vues']);GR['Boutique'].push('vues');
const avantVues=admin;
admin=function(){const h=avantVues();return atab!='vues'?h:h.replace('<div class="box">',()=>'<div class="box"><p>Bloc de la page produit. Un nombre saisi à la main est suivi de « (exemple) ». Décoche la ligne pour n’afficher ni nombre ni « exemple ». Avec un vrai compteur branché, « (exemple) » disparaît tout seul.</p>')};
const lien=(h,t,c='')=>`<a class="${c}" href="#${h}">${e(tf(t))}</a>`;
const boutique=c=>D.menu.map(m=>lien('c-'+slug(m.nom),m.nom,c)).join('')+lien('c-tout','Tout voir',c);
const aide=c=>[['suivi','Suivre ma commande'],['compte','Mon compte'],['panier','Panier'],['faq','F.A.Q.'],['contact','Nous contacter']].map(x=>lien(...x,c)).join('');
const infos=c=>D.pages.map(g=>lien('p-'+slug(g.nom),g.nom,c)).join('')+lien('retractation','Rétractation',c);
const menuP=drawer;
drawer=function(mode){menuP(mode);if(mode!='menu')return;const s=$('#side'),garde=['#q','#res','.nm-d','.grid.two'].map(x=>s.querySelector(x));
const bloc=(t,l,o='')=>`<details class="mn" ${o}><summary>${e(tf(t))}</summary>${l}</details>`;
s.innerHTML=`<button data-act="close">✕ ${e(tf('Fermer'))}</button><div id="m-q"></div>${lien('ma-tenue','Crée ta tenue','mn-cta')}${bloc('Boutique',boutique('mi'),'open')}<div id="m-m"></div>${bloc('Aide',aide('mi'))}${bloc('Informations',infos('mi'))}<div id="m-l"></div>`;
const [q,res,mq,lg]=garde,mettre=(i,...n)=>s.querySelector(i).append(...n.filter(Boolean));mettre('#m-q',q,res);mettre('#m-m',mq);mettre('#m-l',lg)};
document.head.insertAdjacentHTML('beforeend',`<style>
#app #tenue,#app .tn-page{background:var(--t)!important;color:var(--tt)!important;padding:32px 12px!important}
#app #tenue :is(h2,h2 *,p,a),#app .tn-page>:is(h2,h2 *,p){color:var(--tt)!important}
#side .mn{border-bottom:1px solid #8884}#side .mn>summary{padding:16px 4px;font-weight:900;text-transform:uppercase;cursor:pointer}#side .mn .mi{display:block;padding:13px 14px}#side .mn-cta{display:block;margin:14px 0;padding:16px;border-radius:30px;background:var(--grad,var(--a));color:#FFFFFF;text-align:center;font-weight:900}</style>`);
render();
}
