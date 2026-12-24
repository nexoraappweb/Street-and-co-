(()=>{
if(!SHOP.length)return;
const avant=draw;draw=function(){D.produits=SHOP;avant()};
let envoi=false;
async function payer(){
 if(envoi)return;envoi=true;
 try{
  const items={};
  cart.forEach((i,n)=>{const p=SHOP[i];const v=p.variantes.find(v=>v.ok&&(!p.pos||v.o[p.pos-1]==sz[n]));if(!v)throw new Error(p.nom+' '+(sz[n]||'')+' : épuisé');items[v.id]=(items[v.id]||0)+1});
  await fetch('/cart/clear.js',{method:'POST'});
  const r=await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:Object.entries(items).map(([id,quantity])=>({id:+id,quantity}))})});
  if(!r.ok)throw new Error((await r.json()).description||'Stock insuffisant');
  localStorage.setItem('sh_paye','1');
  location.href=off&&D.panier.code?'/discount/'+encodeURIComponent(D.panier.code)+'?redirect=/checkout':'/checkout';
 }catch(err){alert(err.message);location.hash='panier'}
 finally{envoi=false}
}
checkout=function(){if(!cart.length)return box('Commande',cartHTML());setTimeout(payer);return box('Commande','<p>Redirection vers le paiement sécurisé…</p>')};
addEventListener('pageshow',e=>{if(e.persisted&&location.hash=='#commande')location.hash='panier'});
if(localStorage.getItem('sh_paye'))fetch('/cart.js').then(r=>r.json()).then(c=>{if(!c.item_count){cart=[];sz=[];saveCart();localStorage.removeItem('sh_paye');render()}});
if(!location.hash){const P=SHOP_PAGE;
 if(P.type=='product'){const i=SHOP.findIndex(p=>p.handle==P.produit);if(i>=0)location.hash='produit-'+i}
 else if(P.type=='collection'&&P.collection)location.hash='c-'+slug(P.collection);
 else if(P.type=='cart')location.hash='panier';
 else if(P.type=='page'&&['faq','contact','suivi','retractation','compte','ma-tenue'].includes(P.page))location.hash=P.page;
 else if(P.type=='list-collections'||P.type=='search')location.hash='c-tout'}
render();
})();
