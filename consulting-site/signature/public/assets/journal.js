(() => {
  const dialog = document.querySelector('.jr-dialog');
  if (!dialog?.showModal) return;
  const en = document.documentElement.lang === 'en';
  const feed = dialog.querySelector('.jr-feed');
  const slides = [...feed.querySelectorAll('.jr-slide')];
  const selectors = [...dialog.querySelectorAll('[data-go]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active, resume = false, opener;
  const quiet = () => reduced.matches || document.body.dataset.motionPaused === 'true' || navigator.connection?.saveData;
  const notify = () => window.dispatchEvent(new Event('bm:player'));
  function play(video) {
    if (!video.src) {
      video.muted = true;
      video.src = video.dataset.src;
    }
    video.play().catch(() => { /* Keep the poster and link if playback is blocked. */ });
  }
  function select(index, explicit=false) {
    if (active === index || !dialog.open) return;
    active = index;
    slides.forEach((slide,i) => {
      const current = i === index;
      const video = slide.querySelector('video');
      if (!current) video.pause();
      if (!current && slide.contains(document.activeElement)) dialog.querySelector('.jr-x').focus({preventScroll:true});
      slide.inert = !current;
      selectors[i].setAttribute('aria-pressed',String(current));
      if (current) {
        video.poster = video.dataset.src.replace(/\.mp4$/,'.webp');
        if (video.readyState) video.currentTime = 0;
        if (explicit || !quiet()) play(video);
      }
    });
  }
  function jump(index, instant=false) {
    if (index < 0 || index >= slides.length) return;
    if (instant) select(index,true);
    const skip = Math.abs(index-active)>1;
    feed.scrollTo({top:index*feed.clientHeight,behavior:instant||skip||quiet()?'instant':'smooth'});
  }
  slides.forEach(slide => {
    const video = slide.querySelector('video');
    const toggle = slide.querySelector('.jr-toggle');
    const lines = [...slide.querySelectorAll('p')];
    const progress = slide.querySelector('.jr-line');
    const update = () => {
      toggle.dataset.playing = String(!video.paused);
      toggle.setAttribute('aria-label',video.paused?(en?'Play video':'Lire la vidéo'):(en?'Pause video':'Mettre la vidéo en pause'));
    };
    for (const event of ['play','pause','ended']) video.addEventListener(event,update);
    const change = () => video.paused ? play(video) : video.pause();
    toggle.addEventListener('click',change);
    video.addEventListener('click',change);
    video.addEventListener('timeupdate',() => {
      const part = video.currentTime/(video.duration||12);
      lines.forEach((line,i) => line.hidden = i !== Math.min(2,Math.floor(part*3)));
      progress.style.transform = 'scaleX('+part+')';
    });
    video.addEventListener('error',() => {
      toggle.hidden = true;
      lines.forEach((line,i) => line.hidden = i !== 2);
    });
  });
  document.querySelectorAll('[data-watch]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click',() => {
      opener = button;
      dialog.showModal();
      notify();
      jump(slides.findIndex(s=>s.dataset.clip===button.dataset.watch),true);
    });
  });
  selectors.forEach((button,i) => button.addEventListener('click',() => jump(i)));
  feed.addEventListener('scroll',() => {
    if (!dialog.open || !feed.clientHeight) return;
    const pos = feed.scrollTop/feed.clientHeight;
    if (Math.abs(pos-Math.round(pos)) < .18 && slides[Math.round(pos)]) select(Math.round(pos));
  },{passive:true});
  dialog.addEventListener('keydown',e => {
    if (['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)) {
      e.preventDefault();
      jump(active+(e.key.endsWith('Down')?1:-1));
    }
  });
  dialog.querySelector('.jr-x').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',() => {
    slides.forEach(slide=>slide.querySelector('video').pause());
    active=undefined;
    resume=false;
    notify();
    opener?.focus({preventScroll:true});
  });
  dialog.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>dialog.close()));
  window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close()});
  document.addEventListener('visibilitychange',() => {
    if (!dialog.open) return;
    const video = slides[active]?.querySelector('video');
    if (!video) return;
    if (document.hidden) {
      resume=!video.paused;
      video.pause();
    } else if (resume) play(video);
  });
  if ('ResizeObserver' in window) new ResizeObserver(()=>{
    if (dialog.open && slides[active]) jump(active,true);
  }).observe(feed);
})();
