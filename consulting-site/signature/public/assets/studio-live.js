(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lead=document.querySelector('[data-lead]');
  const all=q=>[...document.querySelectorAll(q)];
  const cases=all('[data-case]');
  let paused=false;
  addEventListener('bm:motion',event=>{paused=event.detail.paused});
  function setEngagement(index) {
    document.querySelector('.mv-case')?.setAttribute('data-selected',index);
    cases.forEach((c,i)=>{ c.open=i===index });
    all("[data-book]").forEach((el,i)=>{el.hidden=i!==index});
    dispatchEvent(new Event("bm:engagement"));
  }
  cases.forEach((c,i)=>{
    c.querySelector('summary').addEventListener('click',e=>{
      if(cases.length){
        e.preventDefault();
        const oldTop=c.getBoundingClientRect().top;
        setEngagement(i);
        const top=c.getBoundingClientRect().top;
        if(top<80&&oldTop>=80) c.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
  });
  if(lead) {
    const film=lead.querySelector('video');
    const header=document.querySelector('.site-header');
    const onScroll=()=>header.classList.toggle('mv-solid',scrollY>35);
    addEventListener('scroll',onScroll,{passive:true});
    onScroll();
    let visible=true,loaded=false;
    const portrait=matchMedia('(max-width:720px) and (orientation:portrait)');
    const poster=film.poster;
    function frame(){film.poster=portrait.matches ? film.dataset.portrait : poster}
    const compact=matchMedia('(max-width:720px)');
    let format;
    function reframe(){
      const next = portrait.matches ? 'portrait' : compact.matches ? 'compact' : 'wide';
      if(next===format)return;
      format=next;
      frame();
      loaded=false;
      updateFilm();
    }
    portrait.addEventListener('change',reframe);
    compact.addEventListener('change',reframe);
    const connection=navigator.connection;
    const updateFilm=()=>{
      const asleep=document.hidden||!visible||!!document.querySelector('.jr-dialog[open]');
      lead.classList.toggle('mv-sleep',asleep);
      if(asleep||paused||reduced.matches||connection?.saveData){
        film.pause();
        return;
      }
      if(!loaded){
        loaded=true;
        film.muted=true;
        for(const src of film.querySelectorAll('source')) src.src=src.dataset.src;
        film.load();
      }
      if(film.paused)film.play().catch(()=>{ /* Keep the poster visible. */ });
    };
    window.addEventListener('bm:player',updateFilm);
    window.addEventListener('bm:motion',updateFilm);
    document.addEventListener('visibilitychange',updateFilm);
    reduced.addEventListener('change',updateFilm);
    connection?.addEventListener?.('change',updateFilm);
    // The opening film yields when its lower edge leaves the middle
    // of the screen. A small dead band prevents scroll anchoring from
    // switching playback back while the following chapter settles.
    function checkOpening(){
      const box=lead.getBoundingClientRect();
      const inFrame=box.bottom>Math.min(innerHeight,box.height)*(visible ? .46 : .54) && box.top<innerHeight;
      if(visible!==inFrame){visible=inFrame;updateFilm()}
    }
    window.addEventListener('scroll',checkOpening,{passive:true});
    window.addEventListener('resize',checkOpening);
    window.addEventListener('bm:cut-request',()=>{
      if(visible){visible=false;updateFilm()}
    });
    checkOpening();
    reframe();
    // Canvas 2D preserves a moving three-dimensional curve when WebGL is unavailable.
    let initialized=false;
    const fallback=()=>{
      if(initialized||lead.querySelector('[data-kinetic-core]').dataset.ready)return;
      initialized=true;
      const canvas=lead.querySelector('[data-mesh-fallback]');
      const ctx=canvas.getContext('2d');
      if(!ctx)return;
      let w=0,h=0,r=0,t=0,last=0,request=0,visible=true;
      const TAU=Math.PI*2;
      const rows=Array.from({length:210},(_,i)=>{
        const k=TAU*i/210,rad=1.05+.38*Math.cos(3*k);
        return [rad*Math.cos(2*k),rad*Math.sin(2*k),.5*Math.sin(3*k),k];
      });
      function draw(){
        ctx.clearRect(0,0,w,h);
        const a=t*.39,b=.56+.25*Math.sin(t*.36),c=-.34;
        const v=rows.map(([x,y,z,k])=>{
          let q=y*Math.cos(b)-z*Math.sin(b),d=y*Math.sin(b)+z*Math.cos(b);
          let p=x*Math.cos(a)+d*Math.sin(a),s=d*Math.cos(a)-x*Math.sin(a);
          return [(p*Math.cos(c)-q*Math.sin(c))*r+w*.5,(p*Math.sin(c)+q*Math.cos(c))*r+h*.5,s,k]
        });
        v.map((pt,i)=>[pt,v[(i+1)%v.length]]).sort((a,b)=>a[0][2]-b[0][2]).forEach(([[x,y,z,k],[nx,ny]])=>{
          const dist=Math.hypot(ny-y,nx-x)||1;
          const weight=r*(.19+.078*Math.sin(k*2+t*.9)+.018*z);
          const sx=(ny-y)/dist*weight,sy=(x-nx)/dist*weight;
          const g=ctx.createLinearGradient(x-sx,y-sy,x+sx,y+sy);
          const f=.23+.17*Math.sin(k*3+t*.72);
          g.addColorStop(0,'#caff43');g.addColorStop(.045,'#4966b2');g.addColorStop(f,'#070e1c');
          g.addColorStop(.51,'#8e9eb3');g.addColorStop(1-f,'#e3edf6');g.addColorStop(.97,'#263458');g.addColorStop(1,'#b3ff4c');
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);
          ctx.lineWidth=weight*2;ctx.lineCap='round';ctx.strokeStyle=g;ctx.stroke();
        });
        canvas.dataset.ready='true';
      }
      function resize(){
        const d=Math.min(1.5,devicePixelRatio||1);
        w=canvas.width=canvas.clientWidth*d;h=canvas.height=canvas.clientHeight*d;
        r=Math.min(w,h)/4.04;draw();
      }
      function loop(now){
        request=requestAnimationFrame(loop);
        if(now-last<39)return;
        t+=Math.min(80,now-last)/1000;last=now;
        draw();
      }
      function sync(){
        cancelAnimationFrame(request);
        if(!reduced.matches&&!paused&&visible&&!document.hidden)request=requestAnimationFrame(loop);
      }
      if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize);
      if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(lead);
      addEventListener('bm:motion',sync);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
      resize();sync();
    };
    addEventListener('bm:usecanvas',fallback);
    if(document.readyState==='complete')fallback();else document.addEventListener('DOMContentLoaded',fallback,{once:true});
  }
  const slot = document.getElementById('slot');
  if(slot) {
    const times = all('[data-zone]').map(el=>[el, new Intl.DateTimeFormat('fr-FR',{timeZone:el.dataset.zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'})]);
    const nowBtn = document.querySelector('[data-now]');
    const parisDate = new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',day:'2-digit',month:'2-digit',year:'numeric'});
    const labelDate = new Intl.DateTimeFormat(document.documentElement.lang==='en'?'en-GB':'fr-FR',{timeZone:'Europe/Paris',day:'numeric',month:'short'});
    let live=true;
    function refresh(){
      const now=new Date();
      const [d,m,y]=parisDate.format(now).split('/').map(Number);
      const mins=x=>{const [hr,mn]=times[0][1].format(x).split(':').map(Number);return hr*60+mn};
      const noonUTC=new Date(Date.UTC(y,m-1,d,12));
      const target=live ? now : new Date(+noonUTC+(Number(slot.value)-mins(noonUTC))*60000);
      times.forEach(([el,fmt],i)=>{
        el.textContent=fmt.format(target);
        const [hour,minute]=el.textContent.split(':').map(Number);
        const clock=el.parentElement.querySelector('.dial');
        clock.style.setProperty('--hour',(hour*30+minute/2)+'deg');
        clock.style.setProperty('--minute',(minute*6)+'deg');
        const delta=(Number(el.textContent.split(':')[0])-Number(times[0][0].textContent.split(':')[0])+36)%24-12;
        el.nextElementSibling.textContent=i===0?(document.documentElement.lang==='en'?'Reference':'Référence'):(delta>0?'+':delta<0?'−':'')+Math.abs(delta)+' h';
      });
      if(live)slot.value=String(15*Math.round(mins(now)/15));
      const label=times.map(([el])=>el.previousElementSibling.textContent+' '+el.textContent).join(', ');
      slot.setAttribute('aria-valuetext',label);
      slot.style.setProperty('--pos',(Number(slot.value)-420)/7.8+'%');
      document.querySelector('[data-date]').textContent=labelDate.format(target);
      nowBtn.setAttribute('aria-pressed',String(live));
      slot.classList.toggle('mv-outside',live&&(mins(now)<420||mins(now)>1200));
    }
    const choose=()=>{live=false;refresh()};
    slot.addEventListener('input',choose);
    slot.addEventListener('click',choose);
    // At night the live time is outside the slider. Home/End can already
    // match its clamped value, which does not trigger a native input event.
    slot.addEventListener('keydown',e=>{
      if(live && (e.key==='Home'||e.key==='End')){
        e.preventDefault();
        slot.value=e.key==='Home'?slot.min:slot.max;
        choose();
      }
    });
    nowBtn.addEventListener('click',()=>{live=true;refresh()});
    refresh();
    setInterval(()=>{if(live)refresh()},20000);
  }

  // Reveal sections in pairs and animate the report whenever the active stage changes.
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(items=>items.forEach(e=>{
      if(!e.isIntersecting)return;
      e.target.classList.add('mv-here');
      observer.unobserve(e.target);
    }),{rootMargin:'0px 0px -15px 0px'});
    all('.cb-intro,.cb-report,.cb-roles .cb-title,.specialty,body:not(.is-studio) .cb-roledata details,.cb-decision,.cb-urban,.cb-twins article,.cb-steps-area li,.cb-locations>div,.cb-faq details,.cb-get .cb-bound,.cb-mini .cb-bound').forEach((el,i)=>{
      el.classList.add('mv-reveal');el.style.setProperty('--delay',(i%2)*65+'ms');observer.observe(el)
    });
    document.addEventListener('focusin',e=>e.target.closest('.mv-reveal')?.classList.add('mv-here'));
    all('.cb-decision,.mv-overlap,.cb-banner').forEach(el=>el.setAttribute('data-drift',''));
    const active=new Set();let pending=0;
    function update(){
      pending=0;if(paused||reduced.matches)return;
      active.forEach(el=>{
        const size=el.getBoundingClientRect(),frac=(innerHeight*.5-size.top-size.height*.5)/(size.height+innerHeight);
        el.style.setProperty('--depth',Math.max(-1,Math.min(1,frac*2)).toFixed(3));
      });
    }
    function schedule(){if(!pending&&active.size&&!paused&&!reduced.matches)pending=requestAnimationFrame(update)}
    const monitor=new IntersectionObserver(entries=>{
      entries.forEach(e=>e.isIntersecting?active.add(e.target):active.delete(e.target));schedule()
    });
    all('[data-drift]').forEach(el=>monitor.observe(el));addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('bm:motion',schedule)
  }
})();
