
product=function(i){
const x=D.produits[i];if(!x)return wrap('Produit introuvable','');
const g=D.panier,imgs=[x.image,x.image2,...(x.photos||[])].filter(Boolean),tailles=(x.tailles||'').split(',').map(v=>v.trim()).filter(Boolean),stk=stockDe(x),fini=stk===0,av=avisDe(x.nom),dep=depart(),mot=x.categorie=='Chaussures'?'pointure':'taille',mots=x.nom.split(' '),fin=mots.length>1?mots.pop():'',eco=x.ancien>x.prix?x.ancien-x.prix:0;
const dl=val('delai_livraison')||'',n=/jour|\bj\b/i.test(dl)&&dl.match(/\d+/g),jour=k=>{const d=new Date();d.setDate(d.getDate()+k);return d.toLocaleDateString('fr',{weekday:'short',day:'numeric',month:'short'})};
const acc=(t,h,id='')=>h?`<details class="ac" ${id}><summary>${t}</summary><div>${h}</div></details>`:'';
const bande=(t,k)=>{const l=(D.extras[k]||[]).filter(a=>a.media);return l.length?`<h2 class="u-t">${t}</h2><div class="u-h">${l.map(a=>`<div>${media(a.media)}</div>`).join('')}</div>`:''};
const vids=D.videos.filter(v=>v.video);
const autres=D.produits.filter(y=>y!=x).sort((a,b)=>(b.categorie==x.categorie)-(a.categorie==x.categorie)).slice(0,4);
return `<section class="fiche u">
${codeActif()?`<div class="u-urg"><span>${e(g.titrePopup)}</span><span>Fin dans <span data-end="${e(g.finOffre)}"></span></span></div>
<div class="u-code"><div><b>-${+g.remisePourcent} % avec le code</b><br><small>${e(val('cadeau'))} dès ${e(val('seuil'))}</small></div><button data-act="copy">${e(g.code)} ⧉</button></div>`:''}
<div class="u-gal"><div class="gal2">${imgs.length?imgs.map(v=>pic(v,x.nom)).join(''):pic('',x.nom)}</div>${imgs.length>1?`<button data-nav="-1" style="left:6px" aria-label="Précédent">‹</button><button data-nav="1" style="right:6px" aria-label="Suivant">›</button>`:''}</div>
${imgs.length>1?`<div class="u-th">${imgs.map((v,k)=>`<button data-img="${k}" aria-label="Photo ${k+1}">${media(v)}</button>`).join('')}</div>`:''}
<h1>${e(mots.join(' '))} <em>${e(fin)}</em></h1>
<div class="u-px"><b>${eur(x.prix)}</b>${eco?`<s>${eur(x.ancien)}</s><span>Tu économises ${eur(eco)}</span>`:''}</div>
${av.length?`<div>★ <b>${un(moyenne(av))}/5</b> · ${av.length} avis</div>`:''}
${x.coloris?`<div>Coloris : <b>${e(x.coloris)}</b></div>`:''}
${stk>0&&stk<=5?`<div class="u-hot"><div><b>Ça part vite !</b><br><small>Plus que ${stk} en stock</small></div></div>`:''}
${tailles.length?`<div class="u-lab"><span>Ta ${mot} :</span><button data-guide>Guide des tailles</button></div><div class="tailles"><select id="size"><option value="">Choisis ta ${mot}</option>${tailles.map(v=>`<option>${e(v)}</option>`).join('')}</select></div>`:''}
<div class="achat">${fini?'<button class="cta off" disabled>Épuisé</button>':`<button class="cta" data-add="${i}">Ajouter au panier</button>`}${D.general.whatsapp?`<button class="cta wab" data-wa="${i}">WhatsApp</button>`:''}</div>
${dep?`<div><b>${dep}</b></div>`:''}
<div class="u-time"><div><b>Commande</b><small>${jour(0)}</small></div><div><b>Expédition</b><small>${dep?jour(0):'Après préparation'}</small></div><div><b>Livraison</b><small>${n?jour(+n[0])+' – '+jour(+n.at(-1)):e(dl||'Selon ton adresse')}</small></div></div>
${D.textes.notePhoto?`<div class="u-hot"><div>${e(D.textes.notePhoto)}</div></div>`:''}
<div>${acc('Description',x.description?`<p style="white-space:pre-line">${e(x.description)}</p>`:'')}${tailles.length?acc('Guide des tailles',mise(x.categorie=='Chaussures'?D.pagesTxt.guide_chaussures:D.pagesTxt.guide_vetements),'id="guide"'):''}${acc('Livraison',mise(D.pagesTxt.fiche_livraison))}${acc('↩️ Retours',mise(D.pagesTxt.fiche_retours))}
${av.length||D.general.whatsapp?acc(av.length?'Avis sur ce produit':'✍️ Donner mon avis',av.map(a=>`<p><span class="etoiles">${etoiles(noteDe(a))}</span> ${e(a.texte)} <b>${e(a.auteur)}</b></p>`).join('')+(D.general.whatsapp?`<div class="pick">${[1,2,3,4,5].map(k=>`<button data-star="${k}" class="on" aria-label="${k}/5">★</button>`).join('')}</div>${inp('av-nom','Ton prénom')}<textarea id="av-txt" rows="3" placeholder="Ton avis"></textarea><p id="av-err"></p><button data-avis="${i}">Envoyer sur WhatsApp</button>`:''),'id="avis-produit"'):''}</div>
${vids.length?`<h2 class="u-t">Vu sur <em>TikTok</em></h2><div class="u-h">${vids.map(v=>`<div>${media(v.video)}</div>`).join('')}</div>`:''}
</section>
${D.sections.avis?`<section id="avis" class="reveal center">${title('avis')}<div class="row">${photosAvis().map(a=>`<div class="card rev">${pic(a.image,'Photo client')}<div></div></div>`).join('')}</div></section>`:''}
<section class="fiche u">${bande('Vos <em>messages</em>','messages')}${bande('Les commandes <em>du jour</em>','commandes')}
<h2 class="u-t">Commande en toute <em>confiance</em></h2><div class="u-g">${D.bandeau.slice(0,4).map((v,k)=>`<span><i>${EMO[k]}</i>${e(v)}</span>`).join('')}</div>
<h2 class="u-t">Tu aimeras <em>aussi</em></h2><div class="u-g">${autres.map(card).join('')}</div></section>
${fini?'':`<div class="buybar"><div><small>${e(x.nom)}</small><b>${eur(x.prix)}</b></div><button data-add="${i}">Ajouter au panier</button></div>`}`};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-nav]');if(b){const c=$('.gal2');c.scrollBy({left:c.clientWidth*b.dataset.nav,behavior:'smooth'})}});
/* Admin : contenu de la page produit */
TABS.push(['fiche','Page produit','']);GR['Boutique'].push('fiche');D.textes.notePhoto??='';
const adminF=admin;
admin=function(){if(atab!='fiche')return adminF();return `<section class="adm"><h2>Administration</h2><p class="center"><a class="btn k" href="#accueil">Voir le site</a></p>${navAdm()}<div class="box"><label>Message photo avant envoi (vide = caché)<textarea data-p="textes.notePhoto">${e(D.textes.notePhoto)}</textarea></label><h3>Commandes du jour</h3>${xtra('commandes')}</div></section>`};
render();
