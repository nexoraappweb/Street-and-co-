
(()=>{
const CDJ=`:host{display:block;color:#fff}
div.box.box.box.box{background:radial-gradient(90% 40% at 50% 0,#ca080838,#0000),#120505!important;border-color:#ff4d4d40!important}
.box.box.box h2,.box.box.box h2 *{color:#fff!important;-webkit-text-fill-color:#fff!important}
.box .card.card.card.col2{width:70%!important;max-width:270px;border-radius:24px!important;overflow:hidden;background:#1b0b0c!important;border:1px solid #ffffff24!important;box-shadow:0 18px 30px #000a;text-align:left}
.box .card.col2 p{position:relative;display:flex;flex-direction:column;gap:7px;margin:0;padding:18px 15px 15px;background:#1b0b0c!important;border-top:2px dashed #ffffff33;color:#f3e4e4!important}
.box .card.col2 p *{color:inherit!important;-webkit-text-fill-color:currentColor!important}
.box .card.col2 p b{font-size:19px;color:#fff!important}
.box .card.col2 .quand{align-self:flex-start;padding:5px 11px;border-radius:30px;background:#1f7a4a40;border:1px solid #3ecf8277;color:#8bf5bd!important;font-weight:800;font-size:11px}
.suivi{height:5px;border-radius:5px;background:linear-gradient(90deg,#8f090b,#ff5a5a,#8f090b) 0/200% 100%;animation:s 2.4s linear infinite}
.box .stat{border:1px solid #ff6b6b55;border-radius:18px;box-shadow:inset 0 1px #ffffff22}
@keyframes s{to{background-position:-200% 0}}
.box .row{padding-block:12px!important}
.box .card.col2:nth-child(odd){rotate:-1.3deg}.box .card.col2:nth-child(even){rotate:1.3deg}
.box .card.col2 p{z-index:2}
.box .card.col2 p::after{content:'';height:22px;margin-top:4px;opacity:.5;background:repeating-linear-gradient(90deg,#fff 0 2px,#0000 2px 5px,#fff 5px 6px,#0000 6px 11px)}
.tampon{position:absolute;right:12px;top:-25px;width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:#1f7a4a;border:2px dashed #fff;box-shadow:0 6px 16px #0008;font-size:23px;font-weight:900;animation:tp 3.2s ease-in-out infinite}
.route{display:flex;align-items:center;gap:10px;margin:14px 18px 0;font-size:22px}.route i{font-style:normal}
.route span{position:relative;flex:1;height:3px;background:repeating-linear-gradient(90deg,#ff5a5a 0 10px,#0000 10px 18px);animation:rt .8s linear infinite}
.route b{position:absolute;top:-18px;left:0;scale:-1 1;animation:cam 4s ease-in-out infinite}
@keyframes tp{0%,70%,100%{scale:1;rotate:-12deg}78%{scale:1.25;rotate:8deg}86%{scale:.95}}
@keyframes rt{to{background-position:18px 0}}
@keyframes cam{to{left:calc(100% - 28px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
window.decorer=(k,rt)=>{if(!rt)return;window.ohBloc?.(k,rt);if(k!='commandes'||rt.querySelector('#cdj'))return;
 const st=document.createElement('style');st.id='cdj';st.textContent=CDJ;rt.append(st);
 rt.querySelectorAll('.card.col2 p').forEach(p=>{const t=p.querySelector('b');if(!t)return;const l=[...p.childNodes].filter(n=>n!==t).map(n=>n.textContent.trim()).filter(Boolean);
  p.replaceChildren(t,...l.map((x,i)=>{const d=document.createElement('span');d.className=i==l.length-1?'quand':'pays';d.textContent=x;return d}),Object.assign(document.createElement('span'),{className:'suivi'}))});
 rt.querySelectorAll('.card.col2 p').forEach(p=>p.insertAdjacentHTML('beforeend','<span class="tampon" aria-hidden="true">✓</span>'));
 rt.querySelector('.box .row')?.insertAdjacentHTML('beforebegin','<div class="route" aria-hidden="true"><i>📦</i><span><b>🚚</b></span><i>🏠</i></div>');
 const n=rt.querySelector('.stat b');if(n&&!D.textes.s_chiffre)n.textContent='📦'};
const tout=()=>window.blocs?.forEach((k,n)=>decorer(k,n.shadowRoot));
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
function espace(){const box=document.querySelector('#app [data-ctab],#app [data-auth]')?.closest('.box');if(!box||box.classList.contains('esp'))return;box.classList.add('esp');
 const u=users[me],tabs=box.querySelector('.tabs');
 if(!u){tabs.insertAdjacentHTML('beforebegin',`<p class="center"><b>Ton espace STREET &amp; CO</b><br>Retrouve tes commandes et commande plus vite.</p><ul class="esp-av">${li(['📦 Suis ton colis étape par étape','⚡ Tes informations déjà remplies','🧾 Tout ton historique au même endroit'])}</ul>`);return}
 box.querySelector('.ln b')?.insertAdjacentHTML('beforebegin','<span class="salut">Content de te revoir 👋</span>');
 const total=u.cmd.reduce((a,c)=>a+(+c.total||0),0),aide=D.general.whatsapp?waLink('Bonjour, une question sur ma commande'):'#contact';
 tabs.insertAdjacentHTML('beforebegin',`<div class="esp-st"><div><b>${u.cmd.length}</b>commande${u.cmd.length>1?'s':''}</div><div><b>${eur(total)}</b>au total</div><div><b>${u.cmd.length?e(u.cmd[0].date):'—'}</b>dernière</div></div><div class="esp-go"><a href="#c-tout"><i>🛍️</i>Boutique</a><a href="#suivi"><i>🚚</i>Suivre</a><a href="${e(aide)}"><i>💬</i>Aide</a></div>`);
 box.querySelectorAll('details').forEach((d,i)=>{const c=u.cmd[i];if(!c)return;d.open=!i;d.querySelector('summary').innerHTML=`<span>Commande ${e(c.num)}</span><b>${eur(c.total)}</b>`;
  d.querySelector('p').outerHTML=`<p>Passée le ${e(c.date)}</p><ul>${li(String(c.liste).split(', ').map(e))}</ul>`})}
new MutationObserver(espace).observe(document.querySelector('#app'),{childList:true,subtree:true});
document.addEventListener('click',ev=>{if(!ev.target.closest('[data-addm]'))return;
 const v=id=>document.querySelector(id).value.trim(),dire=t=>document.querySelector('#am-r').textContent=t,i=+v('#am-c'),marque=v('#am-m'),nom=v('#am-n');
 if(!marque||(i<0&&!nom))return dire('Indique le nom de la marque (et de la section si elle est nouvelle).');
 let m=i<0?D.menu.find(x=>slug(x.nom)==slug(nom)):D.menu[i];if(!m)D.menu.push(m={nom,sous:[]});
 if(m.sous.some(b=>slug(b)==slug(marque)))return dire('Cette marque existe déjà dans cette section.');
 m.sous.push(marque);save();render();setTimeout(()=>{const r=document.querySelector('#am-r');if(r)r.textContent=msg||'Case ajoutée : ajoute son image juste en dessous.'},50)});
tout();espace();setTimeout(tout,900);
})();
