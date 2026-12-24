
(()=>{
const T={msgTag:'MESSAGES CLIENTS',msgTitre:'Vos messages',msgSous:'Photos et messages envoyés après réception.',cmdTag:'EN DIRECT DE L’ENTREPÔT',cmdTitre:'Les commandes du jour',chiffre:'…',chiffreNom:'COLIS EXPÉDIÉS',delai:'24-72 h',delaiNom:'EXPÉDITION',conseil:'Bloc « Ça taille comment ? »',livraison:'Livraison offerte partout dans le monde',retour:'Retour sous 14 jours',paiement:'Paiement sécurisé',marqueTitre:'Notre marque.Nos articles. Pour toi.',stockSous:'En direct de notre stock.',vite:'Ça part vite : les tailles partent une à une.',aussi:'Vous aimerez aussi',autres:'Et bien d’autres marques à découvrir',suivre:'Suis-nous'};
const norm=s=>s.replace(/\s+/g,' ').trim(),val=k=>D.textes['s_'+k];
const fmt=v=>e(v).replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');
const maj=(n,p,v)=>{if(n[p]!==v)n[p]=v};
function fix(root){
 const w=document.createTreeWalker(root,4);let n;
 while(n=w.nextNode()){
  if(n.parentNode.closest?.('h2,style,script'))continue;
  const o=n._o??=n.nodeValue,s=norm(o),k=Object.keys(T).find(k=>T[k]===s);
  let v=o;
  if(k)v=val(k)||o;
  else if(s.startsWith('Unboxings'))v=D.textes.sousTikTok||o;
  else if(o.includes('@ta_marque'))v=o.replace('@ta_marque',D.textes.tiktok||'');
  else if(s=='—/5')n.parentNode.parentNode.style.display='none';
  else if(s=='Noté —/5')v='';
  maj(n,'nodeValue',v);
 }
 root.querySelectorAll('h2').forEach(h=>{
  h._h??=h.innerHTML;h._t??=norm(h.textContent);
  const k=Object.keys(T).find(k=>T[k]===h._t);
  if(k){const x=val(k)?fmt(val(k)):h._h;if(h._x!==x){h.innerHTML=x;h._x=x}}
 });
 const c=root.querySelector('.soft');
 if(c&&val('conseil')){const x=fmt(val('conseil'));if(c._x!==x){c.innerHTML=x;c._x=x}}
}
const sales=new Set,vus=new WeakSet;
const suivre=r=>{if(!vus.has(r)){vus.add(r);sales.add(r);new MutationObserver(()=>sales.add(r)).observe(r,{childList:true,subtree:true,characterData:true})}r.querySelectorAll('div').forEach(d=>d.shadowRoot&&suivre(d.shadowRoot))};
setInterval(()=>{
 if(document.hidden||location.hash.startsWith('#admin'))return;
 const app=document.querySelector('#app');if(app&&!vus.has(app)){vus.add(app);sales.add(app);new MutationObserver(()=>sales.add(app)).observe(app,{childList:true,subtree:true,characterData:true})}
 document.querySelectorAll('div').forEach(d=>d.shadowRoot&&suivre(d.shadowRoot));
 const l=[...sales];sales.clear();l.forEach(r=>r.isConnected!==false&&fix(r));
},500);
TABS.push(['sections','Textes des sections','']);GR['Boutique'].unshift('sections');
const avant=admin;
admin=function(){if(atab!='sections')return avant();
 return `<section class="adm"><h2>Administration</h2><p class="center"><a class="btn k" href="#accueil">Voir le site</a></p>${navAdm()}<div class="box"><p>Vide = texte d’origine. Dans un titre, écris *un mot* pour le mettre en couleur.</p>${Object.entries(T).map(([k,d])=>`<label>${e(d)}<textarea data-p="textes.s_${k}">${e(val(k)||'')}</textarea></label>`).join('')}</div></section>`};
})();
