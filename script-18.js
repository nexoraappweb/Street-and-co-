
/* ===== Mise en ligne Supabase ===== */
(()=>{
const C=window.SUPA||{};if(!C.url||!C.key)return;
const U=C.url.replace(/\/+$/,''),B='sc-medias';
let S=get('sc_sess',null),info='';
const json=(b,h={})=>({method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)});
const api=async(path,o={},auth=true)=>{const t=auth&&S?await jeton():null;
const r=await fetch(U+path,{...o,cache:'no-store',headers:{apikey:C.key,...(t?{Authorization:'Bearer '+t}:{}),...o.headers}});
const j=await r.json().catch(()=>null);if(!r.ok)throw new Error(j?.message||j?.msg||j?.error_description||'Erreur '+r.status);return j};
const session=j=>{S={t:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in-60)*1000};set('sc_sess',S)};
async function jeton(){if(Date.now()>S.x){try{session(await api('/auth/v1/token?grant_type=refresh_token',json({refresh_token:S.r}),false))}catch{S=null;set('sc_sess',null);throw new Error('Session expirée, reconnecte-toi.')}}return S.t}
const sauvegarder=()=>{try{const v=localStorage.getItem('site');if(v&&!localStorage.getItem('site_sauvegarde'))localStorage.setItem('site_sauvegarde',v)}catch{}};

async function charger(){
const[v]=await api('/rest/v1/sc_site?id=eq.site&select=updated_at',{},false);if(!v||v.updated_at===get('sc_ver',null))return;
const[row]=await api('/rest/v1/sc_site?id=eq.site&select=data,updated_at',{},false);
if(!row||row.updated_at===get('sc_ver',null)||(S&&get('sc_dirty',0)))return;
if(S){const[p]=await api('/rest/v1/sc_prive?id=eq.fournisseurs&select=data');p?.data.forEach((l,i)=>{if(row.data.produits[i])row.data.produits[i].fournisseur=l})}
sauvegarder();
if(set('site',row.data)&&set('sc_ver',row.updated_at)){set('sc_dirty',0);location.reload()}}

const dire=t=>{info=t;const n=$('#sc-info');if(n)n.textContent=t};
async function publier(){
const copie=structuredClone(D),cles=new Set(await tx('readonly',s=>s.getAllKeys())),fait={};let manque=0,n=0;
const liens=copie.produits.map(p=>p.fournisseur||'');copie.produits.forEach(p=>p.fournisseur='');
const envoyer=async v=>{if(fait[v])return fait[v];if(!cles.has(v)){manque++;return ''}
const b=await tx('readonly',s=>s.get(v));
const ext=b.type.startsWith('video')?(b.type.includes('webm')?'webm':b.type.includes('quicktime')?'mov':'mp4'):(b.type.split('/')[1]||'webp').split('+')[0];
const nom=v.slice(4)+'.'+ext;dire('Envoi du fichier '+(++n)+'…');
await api(`/storage/v1/object/${B}/${nom}`,{method:'POST',headers:{'Content-Type':b.type,'x-upsert':'true'},body:b});
const url=`${U}/storage/v1/object/public/${B}/${nom}`;
if(copie.adj[key(v)]){copie.adj[key(url)]=copie.adj[key(v)];delete copie.adj[key(v)]}
return fait[v]=url};
const parcourir=async o=>{for(const k in o){const v=o[k];if(typeof v=='string'&&v.startsWith('idb:'))o[k]=await envoyer(v);else if(v&&typeof v=='object')await parcourir(v)}};
await parcourir(copie);
const h={Prefer:'resolution=merge-duplicates,return=representation'},date=new Date().toISOString();
await api('/rest/v1/sc_prive?on_conflict=id',json({id:'fournisseurs',data:liens,updated_at:date},h));
const[row]=await api('/rest/v1/sc_site?on_conflict=id',json({id:'site',data:copie,updated_at:date},h));
sauvegarder();D=structuredClone(copie);D.produits.forEach((p,i)=>p.fournisseur=liens[i]);
set('site',D);set('sc_ver',row.updated_at);set('sc_dirty',0);
info='✓ En ligne : '+n+' fichier(s) envoyé(s)'+(manque?', '+manque+' introuvable(s) sur cet appareil':'');render()}

const save0=save;save=()=>{save0();set('sc_dirty',1)};
const admin2=admin;
admin=()=>{if(!S)return box('Administration',`${inp('sc-mail','Email','','email')}${inp('sc-mdp','Mot de passe','','password')}<button class="wide" data-sc="in">Se connecter</button><p id="sc-info" role="alert">${e(info)}</p>`);
return admin2().replace('</h2>',()=>`</h2><div class="box center"><button class="wide" data-sc="pub">Publier en ligne</button><button class="line" data-sc="get">Récupérer la version en ligne</button><button class="line" data-sc="out">Se déconnecter</button><p id="sc-info" role="status">${e(info)}</p></div>`)};

document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-sc]');if(!b||b.disabled)return;const a=b.dataset.sc;
if(a=='out'){S=null;set('sc_sess',null);info='';render();return}
if(a=='pub'&&!b.dataset.ok&&!/"idb:|\/sc-medias\//.test(JSON.stringify(D))){b.dataset.ok=1;b.textContent='Aucune photo ici : publier quand même ?';return}
if(a=='get'&&get('sc_dirty',0)&&!b.dataset.ok){b.dataset.ok=1;b.textContent='Remplacer les changements de cet appareil ?';return}
b.disabled=true;
try{if(a=='get'){set('sc_dirty',0);set('sc_ver',null);dire('Récupération…');await charger();dire(get('sc_ver',null)?'✓ Version en ligne chargée':'Rien n’a été récupéré : aucune publication trouvée ou stockage plein.')}
else if(a=='pub')await publier();
else{session(await api('/auth/v1/token?grant_type=password',json({email:$('#sc-mail').value.trim(),password:$('#sc-mdp').value}),false));
if(!(await api('/rest/v1/sc_admins?select=user_id')).length){S=null;set('sc_sess',null);throw new Error('Ce compte n’est pas administrateur.')}
info='';set('sc_ver',null);render();await charger()}}
catch(x){dire('Échec : '+x.message)}
b.disabled=false});

window.SC={envoyer:v=>api('/rest/v1/sc_events',json(v,{Prefer:'return=minimal'}),false),
lire:async()=>{const a=[];let l;do{l=await api('/rest/v1/sc_events?select=t,ref,val,at&order=at.desc&limit=1000&offset='+a.length);a.push(...l)}while(l.length==1000&&a.length<20000);return a}};
render();charger().catch(()=>{});
})();
