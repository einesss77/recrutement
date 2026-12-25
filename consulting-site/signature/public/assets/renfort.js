(() => {
  const section = document.querySelector('[data-switch]');
  if (section) {
    const controls = [...section.querySelectorAll('button[aria-controls]')];
    const select = current => {
      for (const button of controls) {
        const active = current === button;
        button.setAttribute('aria-pressed', String(active));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      }
    };
    controls.forEach((button,i) => {
      button.addEventListener('click', () => select(button));
      button.addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const n = controls.length;
        const to = e.key === 'Home' ? 0 : e.key === 'End' ? n-1 : (i + (e.key === 'ArrowLeft' ? -1 : 1) + n) % n;
        select(controls[to]);
        controls[to].focus();
      });
    });
  }
  const profiles = [...document.querySelectorAll('[data-profiles-list] details')];
  function followHash(){
    const detail = profiles.find(d=>d.id===location.hash.slice(1));
    if (detail){ detail.open=true; detail.scrollIntoView({block:'start'}); }
  }
  if(profiles.length){
    followHash();
    addEventListener('hashchange',followHash);
  }
  const need = document.querySelector('form[data-contact]');
  if (need) {
    const field=need.elements.message;
    const hint = {
      profil:['Nous cherchons un développeur pour…','We’re looking for a developer to…'],
      squad:['Notre équipe a besoin de renfort pour…','Our team needs help with…'],
      solution:['Nous souhaitons développer…','We would like to build…'],
      autre:['Nous aimerions échanger sur…','We’d like to discuss…']
    };
    const sync=()=>{
      if(new URLSearchParams(location.search).get('pilotage')==='bm' && need.elements.besoin.value==='autre'){
        field.placeholder=document.documentElement.lang==='en'?'We need help coordinating…':'Nous souhaitons déléguer le pilotage de…';
        return;
      }
      field.placeholder=(hint[need.elements.besoin.value]||['Votre contexte, vos priorités et les délais envisagés…','Your context, priorities and timeline…'])[document.documentElement.lang==='en'?1:0];
    };
    sync();
    need.addEventListener('change',sync);
  }
})();
