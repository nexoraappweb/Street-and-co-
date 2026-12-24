
const FT={bandeauFiche:'',conseilTaille:'Entre deux tailles ? Regarde le guide des tailles.',stat1:'',stat2:'',etape1:'Des sneakers et du streetwear choisis pour leur style.',etape2:'Chaque commande est préparée pour toi.',etape3:'Une question ? Écris-nous.'};
for(const k in FT)D.textes[k]??=FT[k];
L.modele='Groupe de coloris (même mot = même modèle)';NEW.produits.modele='';
const mod=()=>D.produits.forEach(p=>p.modele??='');mod();
const prodE=product;
product=function(i){
const x=D.produits[i],h=prodE(i);if(!x)return h;
const t=document.createElement('div');t.innerHTML=h;
const q=s=>t.querySelector(s),add=(el,pos,html)=>el&&el.insertAdjacentHTML(pos,html),X=D.textes;
const home=document.createElement('div');home.innerHTML=page('accueil');
const bloc=id=>home.querySelector('#'+id)?.outerHTML||'';
if(X.bandeauFiche)add(q('.u-gal'),'beforebegin',`<div class="u-ban">${e(X.bandeauFiche)}</div>`);
if(X.bandeauFiche&&q('.u-code'))q('.u-code').before(q('.u-ban'));
const v=x.modele?D.produits.filter(y=>y.modele==x.modele&&y.image):[];
if(v.length>1)add(q('.u-px'),'afterend',`<div>Coloris : <b>${e(x.coloris||x.nom)}</b> · ${v.length} coloris</div><div class="u-th">${v.map(y=>`<a href="#produit-${D.produits.indexOf(y)}">${media(y.image)}</a>`).join('')}</div>`);
if(x.bestseller)add(q('.u-lab'),'beforebegin',`<div class="u-hot"><div><b>Très demandé en ce moment</b><br><small>L’un de nos best-sellers</small></div></div>`);
add(q('.u .tailles'),'afterend',`<div><small>${e(X.conseilTaille)}</small></div>`);
const j=val('retour_jours');
add(q('.achat'),'afterend',`<div class="u-3"><span>Livraison suivie</span><span><i>↩️</i>${j?'Retour sous '+e(j)+' jours':'Retours'}</span><span>Paiement sécurisé</span></div>`);
t.querySelectorAll('.fiche>h2.u-t').forEach(n=>{if(n.textContent.includes('TikTok')){n.nextElementSibling.remove();n.remove()}});
q('#avis')?.remove();
add(q('.fiche.u'),'afterend',bloc('videos')+bloc('avis'));
const conf=[...t.querySelectorAll('h2.u-t')].find(n=>n.textContent.includes('confiance'));
const ph=D.produits.filter(y=>y.image).slice(0,6);
add(conf,'beforebegin',`${X.stat1||X.stat2?`<div class="u-stat">${[X.stat1,X.stat2].filter(Boolean).map(s=>`<b>${e(s)}</b>`).join('')}</div>`:''}
<h2 class="u-t">Notre marque. Nos articles. <em>Pour toi.</em></h2>${ph.length?`<div class="u-h">${ph.map(y=>`<a href="#produit-${D.produits.indexOf(y)}">${media(y.image)}<br><b>${e(y.nom)}</b></a>`).join('')}</div>`:''}
<div class="u-hot"><div><b>Trouve ta taille</b></div><button data-goto>Je choisis ma taille</button></div>
<div>${[['Notre marque',X.etape1],['Nos articles',X.etape2],['Pour toi',X.etape3]].map((s,k)=>`<div class="u-step"><em>0${k+1}</em><div><b>${s[0]}</b><br><small>${e(s[1])}</small></div></div>`).join('')}</div>`);
const g=conf?.parentElement.querySelectorAll(':scope>h2.u-t');
if(g?.length){const l=g[g.length-1];l.innerHTML=title('meilleures').replace(/<\/?h2>/g,'');add(l.nextElementSibling,'afterend',`<p class="center"><a class="btn line" href="#c-${slug(x.categorie)}">Tout voir</a></p>`)}
add(conf?.parentElement,'afterend',bloc('newsletter'));
add(q('.buybar button'),'beforebegin',`<select data-sync aria-label="Taille"><option value="">Taille</option>${(x.tailles||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<option>${e(s)}</option>`).join('')}</select>`);
q('.buybar>div')?.remove();
return t.innerHTML};
document.addEventListener('change',ev=>{const s=ev.target,m=$('#size');if(!m)return;if(s.matches('[data-sync]'))m.value=s.value;if(s==m){const b=$('[data-sync]');if(b)b.value=m.value}});
document.addEventListener('click',ev=>{if(ev.target.closest('[data-goto]'))$('#size')?.scrollIntoView({block:'center',behavior:'smooth'})});
const adminG=admin;
admin=function(){mod();const h=adminG();if(atab!='fiche')return h;
return h.replace('<div class="box">',()=>'<div class="box">'+Object.entries({bandeauFiche:'Bandeau noir en haut (vide = caché)',conseilTaille:'Conseil de taille',stat1:'Chiffre réel 1 (ex : colis expédiés)',stat2:'Chiffre réel 2 (ex : délai d’expédition)',etape1:'01 Notre marque',etape2:'02 Nos articles',etape3:'03 Pour toi'}).map(([k,l])=>`<label>${l}<input data-p="textes.${k}" value="${e(D.textes[k])}"></label>`).join(''))};
render();
