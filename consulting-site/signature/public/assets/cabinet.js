(()=>{
  const all = q => Array.from(document.querySelectorAll(q));
  const one = q => document.querySelector(q);
  const periods=all('[data-period]');
  periods.forEach((b,i)=>b.addEventListener('click',()=>periods.forEach((n,j)=>{
    n.setAttribute('aria-pressed',String(i===j));
    document.getElementById(n.getAttribute('aria-controls')).hidden=i!==j;
  })));
  one('[data-print]')?.addEventListener('click',()=>window.print());
  function findProfile(){
    const row=document.getElementById(location.hash.slice(1));
    if(row?.matches('.cb-roledata details'))row.open=true;
  }
  window.addEventListener('hashchange',findProfile);
  findProfile();
  const cities=all('[data-city]').map(el=>[el,new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:el.dataset.city})]);
  if(cities.length){
    const clocks=()=>cities.forEach(([el,formatter])=>{el.textContent=formatter.format(new Date())});
    clocks();
    window.setInterval(clocks,15000);
  }
  const need = document.querySelector('form[data-contact]');
  if (need) {
    const field=need.elements.message;
    const hint = {
      profil:['Ex. Notre équipe doit livrer un module de réservation en septembre. Nous travaillons avec React et Node.js.','E.g. Our team needs to deliver a booking module in September. We use React and Node.js.'],
      'data-engineer':['Ex. Nos chiffres de vente diffèrent entre deux outils. Nous voulons fiabiliser nos imports avant la clôture du mois.','E.g. Our sales totals differ across two tools. We need reliable imports before month end.'],
      'ingenieur-ia':['Ex. Notre équipe support veut tester un assistant sur nos guides internes avant la rentrée.','E.g. Our support team wants to test an assistant using our internal guides before September.'],
      squad:['Ex. Nous avons besoin d’une équipe pour développer un portail client et connecter nos données.','E.g. We need a team to build a customer portal and connect our data.'],
      solution:['Ex. Nous voulons remplacer un fichier partagé par un outil de suivi des commandes.','E.g. We want an order tracking tool to replace a shared spreadsheet.'],
      autre:['Ex. Nous hésitons entre un renfort ponctuel et une équipe dédiée.','E.g. We’re deciding between a single specialist and a dedicated team.']
    };
    const sync=()=>{
      if(new URLSearchParams(location.search).get('pilotage')==='bm' && need.elements.besoin.value==='autre'){
        field.placeholder=document.documentElement.lang==='en'?'We need help coordinating…':'Nous souhaitons déléguer le pilotage de…';
        return;
      }
      const selected=need.elements.besoin.value;
      field.placeholder=((selected==='profil' && hint[need.querySelector('select[name=role]').value])||hint[selected]||['Votre contexte, vos priorités et les délais envisagés…','Your context, priorities and timeline…'])[document.documentElement.lang==='en'?1:0];
    };
    sync();
    need.addEventListener('change',sync);
  }
})();

