import {channels} from './channels.mjs';
import {journal} from './journal.mjs';
import {profileCatalog} from './talent-studio.mjs';
import {readFileSync} from 'node:fs';
export const english={};
const t=(fr,en)=>{english[fr]=en;return fr};
const shape=(s)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
const g={
 right:shape('<path d="M3 12h17m-7-7 7 7-7 7"/>'),
 angle:shape('<path d="M5 19 19 5M6 5h13v13"/>'),
 down:shape('<path d="M12 3v18m-7-7 7 7 7-7"/>'),
 left:shape('<path d="M21 12H4m7-7-7 7 7 7"/>'),
 globe:shape('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/>'),
 check:shape('<path d="m5 12 4 4L19 6"/>'),
 file:shape('<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6"/>'),
 branch:shape('<path d="M6 6v12m12-12c0 5-6 7-12 7"/><circle cx="6" cy="4" r="2"/><circle cx="18" cy="4" r="2"/><circle cx="6" cy="20" r="2"/>'),
 alert:shape('<path d="M12 7v6m0 3v.1"/><circle cx="12" cy="12" r="10"/>'),
 code:shape('<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>'),
 plus:shape('<path d="M3 12h18M12 3v18"/>'),
 print:shape('<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17.5 11h1"/>'),
 play:shape('<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke-width="1"/>')
};
const stamp='<svg class="cb-sign" aria-hidden="true" viewBox="0 0 32 20" fill="currentColor"><path d="M0 20 9 0h5L5 20zm9 0 9-20h5l-9 20zm9 0 9-20h5l-9 20z"/></svg>';
const cap=txt=>`<div class="cb-cap">${stamp}<span>${txt}</span></div>`;
const link=(href,txt,cls='primary',ico='angle')=>`<a class="cb-link cb-${cls}" href="${href}"><span>${txt}</span>${g[ico]??""}</a>`;
const places=()=>`<div class="cb-places">${g.globe}<span>${t('Dubaï','Dubai')}</span><i></i><span>Europe</span><i></i><span>${t('Afrique du Nord','North Africa')}</span></div>`;
const profileURL=(slug='')=>'/contact/?besoin=profil'+(slug?'&amp;profil='+slug:'');
const brands={react:'React',nextdotjs:'Next.js',nodedotjs:'Node.js',typescript:'TypeScript',python:'Python',postgresql:'PostgreSQL',pytorch:'PyTorch'};
const logo=id=>readFileSync(new URL('../public/assets/technologies/'+id+'.svg',import.meta.url),'utf8').replace('role="img"','aria-hidden="true" fill="currentColor"').replace(/<title>.*?<\/title>/,'');
const stack=()=>`<section class="cb-tools" aria-label="${t('Exemples de technologies','Technology examples')}"><div class="cb-bound">${Object.entries(brands).map(([id,name])=>`<span>${logo(id)}<b>${name}</b></span>`).join('')}</div></section>`;

function hero(){
 const lines=[t('Des experts IT','IT specialists'),t('dans votre équipe.','on your team.'),t('B&M les encadre.','Managed by B&M.')];
 const pause=shape('<path class="mv-bars" stroke-width="2.6" d="M8 5v14M16 5v14"/><path class="mv-play" d="M7 5l11 7-11 7Z"/>');
 return `<section class="mv-intro kh-hero" data-lead aria-labelledby="mission-title">
  <div class="mv-film" aria-hidden="true">
   <video muted loop playsinline disablepictureinpicture preload="none" poster="/assets/mission-cover.webp" data-portrait="/assets/portrait.webp" tabindex="-1">
    <source media="(max-width:720px) and (orientation:portrait)" data-src="/assets/portrait.mp4" type="video/mp4">
    <source media="(max-width:720px)" data-src="/assets/mission-sm.webm" type="video/webm">
    <source media="(max-width:720px)" data-src="/assets/mission-sm.mp4" type="video/mp4">
    <source data-src="/assets/mission.webm" type="video/webm">
    <source data-src="/assets/mission.mp4" type="video/mp4">
   </video>
  </div>
  <div class="cb-bound mv-shell">
   <div class="mv-text">
    <div class="mv-eyebrow">
     <div class="mv-art" aria-hidden="true"><div class="mv-object"><canvas data-kinetic-core></canvas><canvas data-mesh-fallback></canvas><div class="mv-alternate">${stamp}</div></div></div>
     <span>${t('Cabinet de conseil IT à Dubaï','IT consultancy based in Dubai')}</span>
    </div>
    <h1 class="mv-words" id="mission-title">${lines.map((text,i)=>`<span><b style="--line:${i}">${text}</b></span>`).join(' ')}</h1>
    <p>${t('Nous sélectionnons des profils full stack, data et IA. Vous choisissez la personne qui rejoint votre équipe. Nous assurons son management.','We shortlist full-stack developers, data engineers and AI engineers. You choose who joins your team. We manage them.')}</p>
    <div class="cb-actions">${link(profileURL(),t('Trouver un profil','Find a specialist'),'primary',null)}${link('#suivi',t('Voir le suivi','See how it works'),'ghost',null)}</div>
   </div>
  </div>
  <button type="button" data-motion-toggle hidden aria-pressed="false" aria-label="${t('Mettre les animations en pause','Pause animations')}">${pause}<span data-motion-label>Pause</span></button>
 </section>`;
}
const roleName=profile=>t(profile.name,profile.en);
function footage(file){
 return `<video muted playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1" poster="/assets/${file}.webp">
  <source type="video/webm" data-src="/assets/${file}.webm"><source type="video/mp4" data-src="/assets/${file}.mp4">
 </video>`;
}
const playControl=()=>`<button hidden type="button" class="cut-play" data-cut-play aria-label="${t('Lire la vidéo','Play video')}" data-play="${t('Lire la vidéo','Play video')}" data-stop="${t('Mettre la vidéo en pause','Pause video')}">${g.play}${shape('<path d="M8 5v14M16 5v14" stroke-width="3"/>')}</button>`;
function paths(){
 const rows=[
  ['renfort',t('Un expert IT','One specialist'),t('Nous sélectionnons des candidats selon vos besoins. Vous les rencontrez et choisissez qui rejoint votre équipe.','We shortlist candidates for your needs. You meet them and choose who joins your team.'),t('Vous choisissez votre expert.','You choose your specialist.'),t('Voir les trois profils','Explore all three roles'),'#outsourcing'],
  ['collectif',t('Une équipe dédiée','A dedicated team'),t('Nous réunissons les compétences nécessaires à votre projet et coordonnons le travail de l’équipe.','We bring together the skills your project needs and coordinate the team’s work.'),t('Une équipe, un interlocuteur.','One team, one point of contact.'),t('Former mon équipe','Build my team'),'/contact/?besoin=squad'],
  ['logiciel',t('Un projet sur mesure','A custom project'),t('Nous concevons et développons votre logiciel avec vous, de la première maquette à la mise en ligne.','We design and build your software with you, from the first mockup to launch.'),t('Du premier prototype à la mise en ligne.','From first prototype to launch.'),t('Décrire mon projet','Describe my project'),'/contact/?besoin=solution']
 ];
 return `<section class="mv-paths cb-section" id="accompagnements"><div class="cb-bound mv-case">
  <div class="mv-frame cut" data-kh-reveal>
    ${rows.map(([film,,,caption],i)=>`<div data-book="${i}" ${i?'hidden':''}>${footage(film)}<div class="cut-title"><span>0${i+1} / 03</span><strong>${caption}</strong></div></div>`).join('')}
    ${playControl()}
  </div>
  <div class="mv-cases" data-kh-reveal>
   ${cap(t('Nos offres','Our services'))}
   <h2>${t('Quel renfort','What support')} <em>${t('vous faut-il ?','do you need?')}</em></h2>
   ${rows.map(([,name,copy,,button,url],i)=>`<details data-case="${i}" name="engagement" ${i?'':'open'}>
    <summary><small>0${i+1}</small><strong>${name}</strong>${g.plus}</summary>
    <div class="mv-details"><p>${copy}</p>${link(url,button,'text',url.startsWith('#')?null:'angle')}</div>
   </details>`).join('')}
  </div>
 </div></section>`;
}
function glyph(kind){
 const marks=Array.from({length:35},(_,i)=>{
  const t=i/34;
  const transform=kind===0?`translate(${-53+106*t} ${24-48*t}) skewY(-21) scale(1 ${.7+.3*Math.sin(t*Math.PI)})`:
    kind===1?`translate(0 ${-47+94*t}) rotate(${-18+36*t}) scale(${.78+.22*Math.cos(t*Math.PI*2)} 1)`:
    `rotate(${i*180/35}) translate(20 0) rotate(${30*t})`;
  const form=kind===0?'<rect x="-32" y="-49" width="64" height="98" rx="6"/>':kind===1?'<ellipse rx="87" ry="27"/>':'<ellipse rx="61" ry="34"/>';
  return `<g transform="${transform}" opacity="${.52+.47*Math.cos(t*3)**2}">${form}</g>`
 }).join('');
 return `<svg class="wire" viewBox="-130 -105 260 210" aria-hidden="true" stroke="currentColor" stroke-width=".92" fill="none"><g>${marks}</g></svg>`;
}
function specialties(){
 return `<section class="cb-section cb-roles" id="outsourcing"><div class="cb-bound">
  <div class="roles-heading" data-kh-reveal><div>${cap(t('Nos trois profils','Our three roles'))}
   <h2>${t('Qui rejoint','Who joins')} <em>${t('votre équipe ?','your team?')}</em></h2></div>
   ${link('/profils-et-squads/#outsourcing',t('Comment nous les sélectionnons','How we assess candidates'),'text','right')}
  </div>
  <div class="cb-roledata">${profileCatalog.map((profile,i)=>{
   const {slug}=profile,{stack,scope,question,check}=interview(slug);
   return `<div class="specialty">
    <div class="wire-art" aria-hidden="true">${glyph(i)}</div>
    <h3>${roleName(profile)}</h3><div class="technology">${stack}</div>
    <p>${scope}</p>
    <details id="${slug}" name="specialty"><summary>${t('En entretien','In the interview')}${g.plus}</summary>
     <div class="cb-facts"><h4>${question}</h4><p>${check}</p></div>
    </details>
    ${link(profileURL(slug),t('Discuter de ce profil','Discuss this role'),'text')}
   </div>`
  }).join('')}</div>
 </div></section>`
}
function follow(){
 const commitments=[
  ['trend','<path d="M4 35h32M6 28l9-10 7 5L35 8M25 8h10v10"/><path class="bm-ink" d="M7 35v-3m8 3v-9m8 9v-6m8 6V21"/>',
   t('Suivi des performances','Performance reviews'),t('Chaque semaine, nous vérifions la qualité du travail et le respect de vos objectifs.','Every week, we review the quality of the work and progress against your goals.')],
  ['tech','<path d="m12 10-10 10 10 10m16-20 10 10-10 10"/><path class="bm-ink" d="M24 5 16 35"/>',
   t('Appui technique','Technical support'),t('En cas de blocage, nous aidons votre développeur à trouver et à tester une solution.','If your developer gets stuck, we help them find and test a solution.')],
  ['team','<circle cx="13" cy="12" r="6"/><path d="M2 34v-3a11 11 0 0 1 22 0v3"/><g class="bm-ink"><path d="M24 6a6 6 0 0 1 0 12m3 3a11 11 0 0 1 11 10v3"/></g>',
   t('Suivi individuel','One-to-one support'),t('Nous échangeons en tête-à-tête avec votre développeur sur son intégration et sa charge de travail.','We meet with your developer one to one to discuss their workload and how they’re settling into the team.')],
  ['chat','<path d="M5 5h30v23H18L8 36v-8H5Z"/><path class="bm-ink" d="M12 14h16m-16 6h10"/>',
   t('Un seul interlocuteur','One point of contact'),t('La même personne chez B&M vous accompagne et intervient si la collaboration se complique.','You always speak to the same person at B&M. They step in if collaboration becomes difficult.')]
 ];
 return `<section class="cb-follow cb-section" id="suivi" aria-labelledby="bm-management">
  <div class="cb-bound bm-management" id="points-de-suivi">
   <div class="cb-intro">${cap(t('Inclus dans la mission','Included in every assignment'))}
    <h2 id="bm-management">${t('Vous renforcez votre équipe.','Grow your team.')} <em>${t('Nous assurons le management.','We handle management.')}</em></h2>
    <p>${t('Votre développeur travaille avec votre équipe. Vous fixez ses priorités.','Your developer works with your team. You set the priorities.')}</p>
   </div>
   <div class="bm-services">${commitments.map(([key,icon,title,copy])=>`<article data-kh-reveal>
    <svg class="bm-symbol bm-${key}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icon}</svg>
    <div><h3>${title}</h3><p>${copy}</p></div>
   </article>`).join('')}</div>
    ${link('/contact/?besoin=profil',t('Parler à B&M','Talk to B&M'),'dark',null)}
  </div>
 </section>`;
}
function profilesSection(expanded=false){
 const rows=profileCatalog;
 return `<section class="cb-section cb-roles" id="outsourcing"><div class="cb-bound">
 ${cap(t('Nos trois profils','Our three roles'))}
 <div class="cb-title"><h2>${t('Quel profil recherchez-vous ?','Who do you need?')}</h2><p>${t('Choisissez un profil pour découvrir son rôle et les questions que nous posons en entretien.','Choose a role to see what the specialist does and how we assess candidates.')}</p></div>
 <div class="cb-roledata">${rows.map((profile,i)=>{
 const {slug}=profile;
 const name=roleName(profile);
 const {stack,scope,question,check}=interview(slug);
 return `<details id="${slug}" ${!i?'open':''}><summary><small>0${i+1}</small><strong>${name}</strong><span>${stack}</span>${g.plus}</summary>
 <div class="cb-facts"><div><h4>${t('Son rôle','Responsibilities')}</h4><p>${scope}</p>${link(profileURL(slug),t('Discuter de ce profil','Discuss this role'),'text')}</div>
 <div><h4>${t('Question en entretien','Interview question')}</h4><p>${question}</p>
 ${expanded?`<h4>${t('Ce que nous vérifions','What we check')}</h4><p>${check}</p>`:''}</div></div></details>`
 }).join('')}</div>
 <div class="cb-footlinks">${link(profileURL(),t('Décrire mon besoin','Describe my needs'),'text')}${expanded?link('#formats',t('Les formats','Compare options'),'text','down'):link('/profils-et-squads/#outsourcing',t('Comment nous les sélectionnons','How we assess candidates'),'text','right')}</div>
 </div></section>`
}
function compare(){
 const content=[
 [t('Renfort individuel','Individual specialist'),t('Vous choisissez la personne qui rejoint votre équipe. Nous l’aidons à prendre ses marques et suivons son travail.','You choose who joins your team. We help them settle in and review their work.'),profileURL(),t('Rechercher un profil','Find a specialist')],
 [t('Équipe dédiée','Dedicated team'),t('Vous nous présentez votre projet. Nous formons une équipe et coordonnons son travail.','Tell us about your project. We put together a team and coordinate its work.'),'/contact/?besoin=squad',t('Constituer une équipe','Build a team')]];
 return `<section id="formats" class="cb-section cb-compare"><div class="cb-bound">${cap(t('Formats de mission','Engagement models'))}<div class="cb-twins">${content.map(([title,p,url,btn],i)=>`<article><h2>${title}</h2><p>${p}</p>${link(url,btn,'text')}</article>`).join('')}</div></div></section>`
}
function aboutBand(){
 return `<section class="mv-overlap" id="implantation">
  <div class="cb-bound mv-local">
   <div class="mv-geo-title" data-kh-reveal>${cap(t('B&M Digital Consulting','B&M Digital Consulting'))}
    <h2>${t('Dubaï, Tunis, Paris.','Dubai, Tunis, Paris.')}<br>${t('Nos horaires en commun.','Shared working hours.')}</h2>
    <p>${t('Basés à Dubaï, nous recrutons en Europe et en Afrique du Nord, notamment en Tunisie. Nous vérifions que les horaires et la langue de travail vous conviennent.','Based in Dubai, we recruit in Europe and North Africa, especially Tunisia. We check that each candidate’s hours and working language suit your team.')}</p>
    ${link('/a-propos/',t('Découvrir B&M','About B&M'),'text','right')}
   </div>
   <div class="mv-times" data-kh-reveal>
    <div class="mv-clockbar"><span>${g.globe}${t('Heures locales','Local times')}</span><button type="button" data-now>${t('Maintenant','Now')}</button></div>
    <div class="mv-timegrid">${[['Paris','Europe/Paris'],['Tunis','Africa/Tunis'],[t('Dubaï','Dubai'),'Asia/Dubai']].map(([label,zone])=>`<div><div class="dial" aria-hidden="true"><i></i><i></i></div><span>${label}</span><b data-zone="${zone}"></b><small></small></div>`).join('')}</div>
    <div class="mv-adjust"><label for="slot">${t('Tester une heure de réunion à Paris','Try a meeting time in Paris')}</label><time data-date></time></div>
    <input id="slot" type="range" min="420" max="1200" step="15" value="720" aria-describedby="slot-hint">
    <div class="mv-axis" aria-hidden="true"><span>07:00</span><span>13:30</span><span>20:00</span></div>
    <small id="slot-hint">${t('Horaires indicatifs pour aujourd’hui, selon les fuseaux locaux.','Example times for today, using local time zones.')}</small>
   </div>
  </div>
 </section>`
}

function homeProduct(){
 return `<section class="cb-section bm-product" id="pilotage"><div class="cb-bound">
 <div class="cut product-cut" data-kh-reveal>${footage('pilotage')}${playControl()}</div>
 <div class="cb-intro">${cap(t('Pilotage produit en option','Optional product leadership'))}
 <h2>${t('Vous voulez aussi','Need help')} <em>${t('nous confier le projet ?','running the project?')}</em></h2>
 <p>${t('Nous planifions les tâches, organisons les tests et vous présentons les avancées. Vous décidez quand lancer votre produit.','We plan tasks, organise tests and show you the progress. You decide when to launch.')}</p>
 ${link('/contact/?besoin=autre&amp;pilotage=bm',t('Discuter du pilotage','Discuss product leadership'),'dark')}
 <div class="product-example"><h3>${t('Pour un projet IA','For AI projects')}</h3>
 <p>${t('Nous testons les réponses de l’IA sur vos propres cas et définissons avec vous quand une personne doit prendre le relais.','We test AI answers on your own use cases and agree when a person should step in.')}</p>
 ${link('/services/intelligence-artificielle/',t('Notre approche IA','Our AI practice'),'text','right')}</div>
 </div></div></section>`
}
function option(){
 return `<section class="cb-section cb-product" id="pilotage"><div class="cb-bound cb-split">
 <div class="cb-intro">${cap(t('Pilotage produit en option','Optional product leadership'))}
 <h2>${t('Vous voulez déléguer','Want us to manage')} <br>${t('le pilotage ?','product delivery?')}</h2>
 <p>${t('B&M peut aussi organiser le travail, les tests et les démonstrations. Vous décidez quand lancer votre produit.','We can also plan the work, tests and demos. You decide when to launch.')}</p>
 ${link('/contact/?besoin=autre&amp;pilotage=bm',t('Discuter du pilotage','Discuss product leadership'),'text')}</div>
 <div class="cb-decision"><picture><img loading="lazy" src="/assets/atelier.webp" width="1250" height="704" alt=""></picture><div>
 <h3>${t('Comment cadrer un projet IA ?','How do we scope an AI project?')}</h3>
 <p>${t('Avec vos équipes, nous précisons les sources que l’IA peut consulter, les réponses à tester et les décisions qui demandent une validation humaine.','We work with your team to define which sources the AI can use, which responses to test and which decisions need human approval.')}</p>
 ${link('/services/intelligence-artificielle/',t('Voir notre approche IA','Explore our AI practice'),'text','right')}</div></div>
 </div></section>`
}
function mini(){
 return `<section class="cb-mini"><div class="cb-bound"><h3>${t('Un projet à confier de bout en bout ?','Looking for end-to-end delivery?')}</h3><div>${link('/solutions-sur-mesure/',t('Développement sur mesure','Custom development'),'text','right')}</div></div></section>`
}
function end(){
 return `<section class="cb-get"><div class="cb-bound"><div>${cap(t('Premier échange','Get in touch'))}<h2>${t('Parlons de votre projet.','Let’s talk about your project.')}</h2></div><div class="cb-actions">${link('/contact/',t('Décrire mon besoin','Tell us what you need'),'dark')}${channels()}</div></div></section>`
}
function banner(about){
 return `<section class="cb-banner ${about?'cb-about':''}">
 ${about?`<img src="/assets/renfort-dubai.webp" width="1942" height="809" alt="">`:'<picture><img src="/assets/binome.webp" width="1600" height="900" alt=""></picture>'}
 <div class="cb-bound">${cap(about?'B&M Digital Consulting':t('Les profils IT','IT roles'))}
 <h1>${about?t('B&M, cabinet de','B&M, an IT'):t('Full stack, data, IA.','Full stack, data, AI.')} <br>${about?t('conseil IT à Dubaï.','consultancy in Dubai.'):t('Qui vous manque ?','Who do you need?')}</h1>
 <p>${about?t('Depuis 2022, nous aidons les startups et les PME à renforcer leurs équipes. Nous recrutons en Europe et en Afrique du Nord et assurons le management tout au long de la mission.','Since 2022, we’ve helped startups and small businesses grow their teams. We recruit across Europe and North Africa and manage each specialist throughout the assignment.'):t('Vous nous dites ce que vous voulez faire. Nous vérifions les compétences et les disponibilités des candidats. Vous choisissez après l’entretien.','Tell us what you want to build. We check candidates’ skills and availability. You choose after meeting them.')}</p>
 <div class="cb-actions">${about?link('/contact/',t('Parler à B&M','Talk to B&M')):link('#outsourcing',t('Explorer les profils','Explore roles'),'primary','down')}${about?places():link('#formats',t('Les formats','Compare options'),'ghost','down')}</div></div></section>`
}
function steps(){
 const list=[
 [t('Choisir le profil','Choose a specialist'),t('Vous rencontrez les candidats. Vous connaissez le tarif, les horaires et la date de démarrage avant de choisir.','You meet the candidates and know the rate, hours and start date before making a decision.')],
 [t('Préparer l’arrivée','Prepare onboarding'),t('Nous préparons avec vous les accès aux outils et la première tâche à confier.','Together we arrange access to your tools and agree on a first task.')],
 [t('Suivre le travail','Review progress'),t('Chaque semaine, B&M vérifie les résultats et vous signale les éventuels retards.','Each week we review progress and flag any delays.')],
 [t('Résoudre un désaccord','Resolve disagreements'),t('Nous écoutons chacun, proposons une solution et vérifions qu’elle fonctionne.','We hear both sides, suggest a solution and check that it works.')],
 [t('Organiser la passation','Arrange handover'),t('Nous vérifions que votre équipe a le code, la documentation et les accès nécessaires pour prendre la suite.','We check that your team has the code, documentation and access needed to take over.')]];
 return `<section id="suivi-mission" class="cb-section cb-steps-area"><div class="cb-bound cb-split"><div class="cb-intro">${cap(t('Suivi de mission','Ongoing support'))}<h2>${t('Comment ça se passe ?','How does it work?')}</h2><p>${t('Vous fixez les priorités. Nous assurons le management dès le premier jour.','You set priorities. We manage your specialist from day one.')}</p>${link('/#suivi',t('Ce que B&M prend en charge','What B&M handles'),'text','right')}</div>
 <ol id="demarrage">${list.map(([title,copy],i)=>`<li><small>0${i+1}</small><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}</ol></div></section>`;
}
const wrap=body=>`<div class="cb">${body}</div>`;
function closeHome(){
 return `<section class="cb-get home-close"><div class="cb-bound">
 <div>${cap(t('Premier échange','Get in touch'))}
 <h2>${t('De qui avez-vous','Who do')}<br>${t('besoin ?','you need?')}</h2>
 <p>${t('Dites-nous qui vous recherchez et quand vous souhaitez démarrer. Nous vous aiderons à préciser le profil et le budget.','Tell us who you’re looking for and when you want to start. We’ll help you define the role and budget.')}</p>
 <div class="cb-actions">${link('/contact/',t('Décrire mon besoin','Tell us what you need'),'dark')}${channels()}</div></div>
 <div class="closing-art" aria-hidden="true">${glyph(2)}</div>
 </div></section>`
}
export function renfortHome(){return wrap(hero()+specialties()+follow()+paths()+homeProduct()+aboutBand()+journal(true)+closeHome())}
export function renfortProfiles(){return wrap(banner(false)+stack()+profilesSection(true)+compare()+steps()+option()+questions()+end())}
export function renfortAbout(){return wrap(banner(true)+people()+network()+questions()+end())}

function people(){
 const people=[
 [t('Votre développeur','Your developer'),t('Il utilise vos outils, participe à vos réunions et vous présente son travail.','They use your tools, join your meetings and show you their work.')],
 [t('B&M Digital Consulting','B&M Digital Consulting'),t('Nous encadrons votre développeur et faisons le point avec vous chaque semaine.','We review performance, help resolve issues and check in with you every week.')],
 [t('Vous et votre équipe','You and your team'),t('Vous choisissez votre développeur, fixez les priorités et validez son travail.','You choose your developer, set priorities and approve the work.')]];
 return `<section class="cb-section bm-people" id="interlocuteurs"><div class="cb-bound cb-split">
  <div class="cb-intro">${cap(t('Notre façon de travailler','How we work'))}
   <h2>${t('Avec qui allez-vous travailler ?','Who will you work with?')}</h2>
   <p>${t('Nous développons aussi des logiciels. Cette expérience nous aide à sélectionner les bonnes personnes et à les accompagner sur vos projets.','We also build software. That experience helps us choose the right people and support them on your projects.')}</p>
   ${link('/#suivi',t('Ce que B&M prend en charge','What B&M handles'),'text',null)}
  </div>
  <div class="bm-owners">${people.map(([title,text])=>`<article data-kh-reveal><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
 </div></section>`
}
function network(){
 const areas=[
 [t('Dubaï','Dubai'),t('Notre cabinet est basé à Dubaï. Nous y organisons le recrutement et le suivi de vos équipes.','Our consultancy is based in Dubai, where we coordinate recruitment and team management.')],
 ['Europe',t('Nous recherchons des profils qui connaissent vos outils et parlent la langue de votre équipe.','We look for people who know your tools and speak your team’s language.')],
 [t('Afrique du Nord','North Africa'),t('Nous recrutons notamment en Tunisie, où les horaires de travail sont proches de ceux de la France.','We recruit in Tunisia, where working hours closely match those in France.')]];
 return `<section class="cb-section cb-regions"><div class="cb-bound">
 <div class="cb-title"><h2>${t('Notre réseau, vos horaires.','Our network, your schedule.')}</h2><p>${t('Les horaires de Paris et de Tunis vous donnent deux repères pour organiser les échanges avec un consultant à distance.','Use local times in Paris and Tunis as reference points when scheduling calls with a remote specialist.')}</p></div>
 <div class="cb-locations">${areas.map(([title,copy],i)=>`<div><small>${title}</small><div class="cb-clock"><b>${[t('Dubaï','Dubai'),'Paris','Tunis'][i]}</b><time data-city="${['Asia/Dubai','Europe/Paris','Africa/Tunis'][i]}"></time></div><p>${copy}</p></div>`).join('')}</div></div></section>`
}

function interview(slug){
 return ({
  'developpeur-fullstack':{
   stack:'React · TypeScript · Node.js',
   scope:t('Il développe votre application, de l’interface aux bases de données.','Builds your application, from the screens customers see to the services behind them.'),
   question:t('Comment vérifier qu’un utilisateur ne peut consulter que les dossiers de son entreprise ?','How do you check that users can only see records belonging to their company?'),
   check:t('Le candidat explique où contrôler les droits et comment tester le refus d’accès depuis une autre entreprise.','The candidate explains where to enforce permissions and how to test access from a different company.')
  },
  'data-engineer':{
   stack:'Python · SQL · PostgreSQL',
   scope:t('Il rassemble et vérifie vos données pour fiabiliser vos tableaux de bord.','Brings your data together and checks it so your teams can rely on the numbers.'),
   question:t('Comment relancer un import sans compter deux fois une vente ?','How can we rerun an import without counting a sale twice?'),
   check:t('Le candidat identifie une clé commune aux commandes et explique comment contrôler le total après un second import.','The candidate identifies a common order key and explains how to check the total after a second import.')
  },
  'ingenieur-ia':{
   stack:'Python · PyTorch · RAG',
   scope:t('Il intègre l’IA à vos outils pour automatiser des tâches comme le tri des demandes.','Uses AI to automate tasks such as sorting customer requests.'),
   question:t('Comment détecter une réponse plausible que les sources ne confirment pas ?','How would you detect a plausible answer that is unsupported by the sources?'),
   check:t('Le candidat propose des questions dont la documentation ne contient pas la réponse et vérifie que l’assistant sait le signaler.','The candidate suggests questions the documents cannot answer and checks whether the assistant flags missing information.')
  }
 })[slug];
}
function questions(){
 const items=[
  [t('Puis-je choisir mon développeur ?','Can I choose my developer?'),t('Oui. Vous rencontrez les candidats et connaissez le tarif, les horaires et la date de démarrage avant de choisir.','Yes. You meet the candidates and agree on the rate, hours and start date before you choose.')],
  [t('Le suivi est-il inclus ?','Is ongoing support included?'),t('Oui. B&M encadre votre développeur et fait le point avec vous chaque semaine. Vous pouvez aussi nous confier le pilotage du projet en option.','Yes. We manage your developer and meet with you each week. We can also manage your project as an optional service.')],
  [t('Qui fixe les priorités ?','Who sets priorities?'),t('Vous choisissez ce que votre équipe développe et dans quel ordre. Si vous nous confiez le projet, nous préparons le planning avec vous.','You decide what your team builds and in what order. If we manage the project, we plan it with you.')],
  [t('Quand la mission peut-elle commencer ?','When can a specialist start?'),t('Nous confirmons une date avec vous après avoir vérifié la disponibilité du profil et les conditions de démarrage.','We confirm a date after checking the consultant’s availability and onboarding requirements.')],
  [t('Que se passe-t-il si la collaboration se complique ?','What if collaboration becomes difficult?'),t('Vous nous en parlez directement. Nous échangeons avec le développeur et convenons avec vous de ce qui doit changer.','Talk to us directly. We speak with the developer and agree with you on what needs to change.')],
  [t('Peut-on associer plusieurs profils ?','Can we combine roles?'),t('Oui. Un data engineer peut préparer vos données pendant qu’un développeur full stack construit l’application. Un ingénieur IA intervient si votre projet le nécessite.','Yes. A data engineer can prepare your data while a full-stack developer builds the application. An AI engineer can join if the project calls for it.')]
 ];
 return `<section class="cb-section cb-faq"><div class="cb-split cb-bound"><h2>${t('Vos questions','Your questions')}<br><em>${t('avant de démarrer.','before starting.')}</em></h2><div>${items.map(([q,a])=>`<details><summary>${q}${g.plus}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}

