
/* Configuration à effectuer après création du Google Sheet et déploiement du script Apps Script. */
const INSCRIPTIONS_ENDPOINT = "";
const selectConcours = document.querySelector('[name="concours"]');
fetch('content/concours.json').then(r=>r.json()).then(data=>{
 (data.concours||[]).filter(c=>c.actif!==false).forEach(c=>{
  const o=document.createElement('option');o.value=c.nom;o.textContent=c.nom+(c.date?' — '+c.date:'');selectConcours.appendChild(o);
 });
}).catch(()=>{});
document.getElementById('registration-form').addEventListener('submit',async e=>{
 e.preventDefault();
 const msg=document.getElementById('form-message');
 if(!INSCRIPTIONS_ENDPOINT){msg.textContent="Le formulaire n'est pas encore connecté au service de réception. Contactez le bureau pour finaliser la configuration.";return;}
 const data=Object.fromEntries(new FormData(e.target).entries());
 try{await fetch(INSCRIPTIONS_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});msg.textContent="Votre demande a été transmise. La confirmation sera envoyée par e-mail après configuration du service.";e.target.reset();}
 catch(err){msg.textContent="L'envoi a échoué. Merci de contacter le club.";}
});
