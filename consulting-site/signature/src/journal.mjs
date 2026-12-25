import {posts,tr} from './posts.mjs';

const play = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5q0-1.6 1.5-.7l12 7.4q1.25.8 0 1.6l-12 7.4q-1.5.9-1.5-.7z"/></svg>';
const scene = p => `/assets/${p.clip}`;
const indexName = tr('Le journal B&M','The B&M journal');
const all = tr('Tous les articles','All articles');
const read = tr('Lire l’article','Read article');
const view = tr('Voir la vidéo','Watch video');
const heading = tr('Conseils pratiques','Practical guides');
const intro = tr('Des exemples à reprendre pour recruter un consultant, suivre une livraison ou tester une solution IA.','Examples you can use to hire a specialist, review a delivery or test an AI tool.');
export const journalMeta = {title:indexName, intro};
function cover(p,main=false){
  return `<div class="jr-cover" style="view-transition-name:cover-${p.clip}">
    ${main?`<picture><source media="(max-width:760px)" srcset="${scene(p)}-wide.webp">`:''}
    <img alt="" src="${scene(p)}.webp" width="540" height="960" ${main?'fetchpriority="high"':'loading="lazy"'}>
    ${main?'</picture>':''}
    <button hidden type="button" class="jr-watch" data-watch="${p.clip}" aria-label="${view}" aria-describedby="title-${p.clip}">${play}<span>0:12</span></button>
  </div>`;
}
const card = p=>`<article class="jr-card" data-kh-reveal>
    ${cover(p)}
    <div class="jr-kicker">${p.category}</div>
    <h3 id="title-${p.clip}"><a href="${p.path}">${p.title}</a></h3>
  </article>`;

function player(){
 const label=tr('Vidéos du journal','Journal videos');
 return `<dialog class="jr-dialog" aria-label="${label}">
  <div class="jr-stage">
   <button autofocus class="jr-x" aria-label="${tr('Fermer la vidéo','Close video')}"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="m5 5 14 14m0-14L5 19"/></svg></button>
   <div class="jr-select" role="group" aria-label="${tr('Choisir une vidéo','Choose a video')}">${posts.map(p=>`<button aria-label="${p.title}" data-go="${p.clip}"><i></i></button>`).join('')}</div>
   <div class="jr-feed" tabindex="-1">${posts.map(p=>`<section class="jr-slide" data-clip="${p.clip}">
     <video playsinline muted preload="none" disablepictureinpicture data-src="${scene(p)}.mp4" tabindex="-1" aria-hidden="true"></video>
     <button class="jr-toggle" aria-label="${view}">${play}<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="3"><path d="M8 5v14m8-14v14"/></svg></button>
     <div class="jr-sub"><div class="jr-kicker">${p.category}</div>${p.beats.map((line,i)=>`<p ${i?'hidden':''}>${line}</p>`).join('')}<a href="${p.path}">${read}</a></div>
     <div class="jr-line"></div>
   </section>`).join('')}</div>
  </div>
 </dialog>`;
}
export function journal(home=false){
 const h=home?'h2':'h1';
 return `<section class="jr-index ${home?'jr-home':''}" id="journal"><div class="jr-width">
   <div class="jr-head" data-kh-reveal>
     <div><div class="jr-kicker">${heading}</div><${h}>${tr('Le journal','The journal')} <em>B&M.</em></${h}></div>
     ${home?`<a class="jr-more" href="/blog/">${all}</a>`:`<p>${intro}</p>`}
   </div>
   <div class="jr-grid">${posts.map(card).join('')}</div>
 </div></section>${player()}`;
}
function article(p,i){
 const next=posts[(i+1)%posts.length];
 return `<article class="jr-article">
  <header class="jr-hero jr-width">
    <div class="jr-blurb">
      <a href="/blog/" class="jr-more">${indexName}</a>
      <div class="jr-kicker">${p.category}</div>
      <h1 id="title-${p.clip}">${p.title}</h1>
      <p>${p.lead}</p>
    </div>
    ${cover(p,true)}
  </header>
  <div class="jr-paper"><div class="jr-width jr-body">
    <aside><div class="jr-kicker">${tr('Dans cet article','In this article')}</div>
     ${p.parts.map(([title],n)=>`<a href="#part-${n}">${title}</a>`).join('')}
    </aside>
    <div class="jr-copy">
     ${p.parts.map(([title,a,b],n)=>`<section id="part-${n}"><h2>${title}</h2><p>${a}</p><p>${b}</p></section>`).join('')}
     <div class="jr-tip"><h2>${p.takeaway[0]}</h2><p>${p.takeaway[1]}</p></div>
     <a class="jr-contact" href="/contact/?besoin=profil">${tr('Parler de mon besoin à B&M','Discuss my needs with B&M')}</a>
    </div>
  </div></div>
  <div class="jr-next jr-width"><div class="jr-kicker">${tr('À lire ensuite','Read next')}</div><h2><a href="${next.path}">${next.title}</a></h2><a href="/blog/" class="jr-more">${all}</a></div>
 </article>${player()}`;
}

export const blogPages=[
 ['/blog/',indexName,intro,()=>journal()],
 ...posts.map((p,i)=>[p.path,p.title,p.lead,()=>article(p,i)])
];
