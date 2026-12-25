(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cuts = [...document.querySelectorAll('.cut')];
  let stopped = false, opening = false;
  const states = cuts.map(container => {
    const button = container.querySelector('[data-cut-play]');
    const films = [...container.querySelectorAll('video')];
    let visible = false, previous, held = false;
    function selected(){
      return films.find(v=>!v.closest('[hidden]'));
    }
    function label(){
      const film = selected();
      const playing = film && !film.paused;
      button.dataset.playing = String(!!playing);
      button.setAttribute('aria-label',playing?button.dataset.stop:button.dataset.play);
    }
    function play(film) {
      if (!film) return;
      if (!film.dataset.loaded) {
        film.muted = true;
        for (const source of film.querySelectorAll('source')) source.src = source.dataset.src;
        film.dataset.loaded = 'true';
        film.load();
      }
      film.play().catch(label);
    }
    function sync(){
      const film = selected();
      if (previous !== film) {
        previous?.pause();
        previous = film;
      }
      if (!film) return;
      if (!visible || opening || document.querySelector('.jr-dialog[open]') || document.hidden || stopped || held || reduced.matches || navigator.connection?.saveData) film.pause();
      else if (!film.ended) play(film);
      label();
    }
    button.hidden=false;
    for (const film of films) {
      for (const event of ['playing','pause','ended']) film.addEventListener(event,label);
      film.addEventListener('error',()=>{if(film===selected())button.hidden=true});
    }
    button.addEventListener('click',()=>{
      const film=selected();
      if (!film) return;
      held=!film.paused;
      if (held) film.pause();
      else {
        window.dispatchEvent(new Event('bm:cut-request'));
        play(film);
      }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting&&entry.intersectionRatio>=.45;
        sync();
      },{threshold:[0,.45]}).observe(container);
    }
    return sync;
  });
  const syncAll=()=>states.forEach(update=>update());
  const intro=document.querySelector('.mv-intro video');
  if(intro){
    const refresh=()=>{opening=!intro.paused;syncAll()};
    intro.addEventListener('play',refresh);
    intro.addEventListener('pause',refresh);
    refresh();
  }
  document.addEventListener('visibilitychange',syncAll);
  window.addEventListener('bm:motion',e=>{stopped=e.detail.paused;syncAll()});
  window.addEventListener('bm:engagement',syncAll);
  window.addEventListener('bm:player',syncAll);
  reduced.addEventListener('change',syncAll);
  // On narrow screens the example belongs next to the phase buttons.
  const stacked=matchMedia('(max-width:900px)');
  const examples=document.querySelector('.bm-situations');
  const moveExamples=()=>{
    if(stacked.matches)document.querySelector('.cb-report-nav').after(examples);
    else document.querySelector('.cb-follow .cb-intro .cb-link').before(examples);
  };
  stacked.addEventListener('change',moveExamples);
  moveExamples();
  const moments=[...document.querySelectorAll('[data-moment]')];
  document.querySelectorAll('[data-period]').forEach((btn,i)=>{
    btn.addEventListener('click',()=>{
      moments.forEach((card,j)=>card.hidden=j!==i);
    });
  });
  // Only spin the wire drawings when the corresponding section can be seen.
  if ('IntersectionObserver' in window) {
    const inView=new IntersectionObserver(entries=>{
      entries.forEach(entry=>entry.target.classList.toggle('on-stage',entry.isIntersecting));
    });
    document.querySelectorAll('.wire-art,.closing-art').forEach(el=>inView.observe(el));
  }
})();
