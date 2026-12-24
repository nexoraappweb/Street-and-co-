
/* Pages : après paiement, paiement refusé, mot de passe oublié, introuvable */
{const p0=page,a0=account,d0=draw;let mail='';
const rond=(s,c='')=>`<div class="rond ${c}" aria-hidden="true">${s}</div>`;
const lien=(h,t,c='')=>`<a class="btn wide ${c}" href="#${h}">${t}</a>`;
const merci=()=>{const o=Object.values(users).flatMap(u=>u.cmd||[]).find(o=>o.num==last);
if(!o)return box('Aucune commande récente',`<p class="center">Retrouve une commande avec son numéro.</p>${lien('suivi','Suivre une commande')}${lien('c-tout','Voir la boutique','line')}`);
const c=o.c;return box('Merci pour ta commande',`${rond('✓','ok')}<p class="center">Ta commande <b>${e(o.num)}</b> du ${e(o.date)} est confirmée.</p>${steps()}<h4>Tes articles</h4>${o.liste.split(', ').map(x=>`<p>${e(x)}</p>`).join('')}<h3 class="tl">Total <span>${eur(o.total)}</span></h3>${c?`<h4>Livraison</h4><p>${e(c.nom)}<br>${e(c.adr)}<br>${e(c.cp)} ${e(c.ville)}<br>${e(c.tel)}</p>`:''}<p class="note-test">Paiement de test : aucune somme n’a été débitée.</p>${lien('suivi','Suivre ma commande')}${lien('c-tout','Continuer mes achats','line')}`)};
const refus=()=>box('Paiement refusé',`${rond('✕','non')}<p class="center">Aucune somme n’a été débitée et ton panier est gardé.</p>${lien('commande','Réessayer')}${lien('panier','Voir mon panier','line')}<p class="center"><a href="#contact"><u>Besoin d’aide ?</u></a></p>`);
const oubli=()=>box('Mot de passe oublié ?',`<p class="center">Écris ton email pour en choisir un nouveau.</p>${inp('omail','Email',mail,'email')}<p id="err" role="alert"></p><button class="wide" data-mdp="envoyer">Recevoir le lien</button>${lien('compte','Retour à la connexion','line')}`);
const envoye=()=>!mail?oubli():box('Vérifie ta boîte mail',`${rond('✉')}<p class="center">Si un compte existe pour <b>${e(mail)}</b>, tu vas recevoir un lien. Regarde aussi tes spams.</p><p class="note-test">Test : aucun email n’est envoyé pour l’instant.</p>${lien('nouveau-mdp','Ouvrir le lien (test)')}`);
const nouveau=()=>!users[mail]?box('Lien non valable',`<p class="center">Aucun compte trouvé sur cet appareil avec cet email.</p>${lien('oubli','Réessayer')}`):box('Nouveau mot de passe',`${inp('m1','Nouveau mot de passe (6 caractères minimum)','','password')}${inp('m2','Confirme le mot de passe','','password')}<p id="err" role="alert"></p><button class="wide" data-mdp="changer">Enregistrer</button>`);
const change=()=>box('Mot de passe changé',`${rond('✓','ok')}<p class="center">Connecte-toi avec ton nouveau mot de passe.</p>${lien('compte','Se connecter')}`);
const perdu=()=>box('Page introuvable',`<p class="center">Cette page n’existe pas ou a été déplacée.</p>${lien('accueil','Retour à l’accueil')}${lien('c-tout','Voir la boutique','line')}`);
const R={merci,'paiement-refuse':refus,oubli,'email-envoye':envoye,'nouveau-mdp':nouveau,'mdp-change':change};
page=h=>Object.hasOwn(R,h)?R[h]():h&&!/^(accueil|admin|compte|panier|commande|suivi|faq|contact|nos-marques|ma-tenue|retractation|(c|p|produit)-.*)$/.test(h)&&!(h in D.sections)&&!document.getElementById(h)?perdu():p0(h);
account=()=>{const h=a0();return users[me]||auth!='in'?h:h.replace('<p role="alert">','<p class="center"><a href="#oubli"><u>Mot de passe oublié ?</u></a></p><p role="alert">')};
draw=function(){d0();document.body.classList.toggle('clair',false)};
document.addEventListener('click',async ev=>{const t=ev.target.closest('[data-mdp]');if(!t)return;const dire=m=>$('#err').textContent=m;
if(t.dataset.mdp=='envoyer'){const v=$('#omail').value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(v))return dire('Écris un email valide.');mail=v;location.hash='email-envoye';return}
const a=$('#m1').value;if(a.length<6)return dire('6 caractères minimum.');if(a!=$('#m2').value)return dire('Les deux mots de passe sont différents.');
users[mail].h=await hash(a);set('users',users);mail='';location.hash='mdp-change'});
render()}
