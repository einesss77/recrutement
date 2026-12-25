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
 const lines=[t('Des consultants IT','IT specialists'),t('dans votre équipe.','on your team.'),t('B&M les encadre.','Managed by B&M.')];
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
    <p>${t('Vous choisissez votre consultant full stack, data ou IA parmi les profils que nous sélectionnons en Europe et en Afrique du Nord. Chaque semaine, votre référent B&M vérifie les livraisons et vous aide à lever les blocages.','You choose a full-stack, data or AI specialist from the people we shortlist in Europe and North Africa. Each week, your B&M lead reviews deliveries and helps resolve blockers.')}</p>
    <div class="cb-actions">${link(profileURL(),t('Trouver un consultant','Find a specialist'),'primary',null)}${link('#suivi',t('Voir le suivi','See how it works'),'ghost',null)}</div>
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
  ['renfort',t('Un consultant IT','One IT specialist'),t('Vous avez déjà une équipe et il vous manque une compétence. Nous évaluons les candidats sur un problème proche du vôtre. Vous rencontrez le consultant avant de décider.','You have a team and need a specific skill. We assess candidates on a problem similar to yours. You meet the specialist before you decide.'),t('Vous choisissez votre consultant.','You choose your specialist.'),t('Voir les trois profils','Explore all three roles'),'#outsourcing'],
  ['collectif',t('Une équipe dédiée','A dedicated team'),t('Nous assemblons les compétences nécessaires à votre produit. Votre référent coordonne les spécialistes et vous indique ce qui doit être tranché pour tenir le prochain jalon.','We bring together the skills your product requires. Your B&M lead coordinates the team and flags the decisions needed to reach the next milestone.'),t('Une équipe, un interlocuteur.','One team, one point of contact.'),t('Former mon équipe','Build my team'),'/contact/?besoin=squad'],
  ['logiciel',t('Un projet sur mesure','A custom project'),t('B&M conçoit et développe votre outil avec vos utilisateurs. Vous testez chaque version et décidez quand la mettre en service.','B&M designs and builds your tool alongside its users. You test each version and decide when to launch.'),t('Du premier prototype à la mise en ligne.','From first prototype to launch.'),t('Décrire mon projet','Describe my project'),'/contact/?besoin=solution']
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
    <div class="mv-details"><p>${copy}</p>${link(url,button,'text',url.startsWith('#')?'down':'angle')}</div>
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
  <div class="roles-heading" data-kh-reveal><div>${cap(t('Exemples de missions','Sample assignments'))}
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
function report(){
 const phases=[
  [t('Démarrage','Kickoff'),t('Objectif de la semaine','This week’s goal'),
   [t('Votre besoin','Your goal'),t('Permettre au support d’exporter les commandes payées sans retraiter le fichier à la main.','Let support export paid orders without manually editing the file.')],
   [t('Travail du développeur','Developer’s task'),t('Reprendre les filtres de l’écran dans le fichier CSV et préparer trois commandes de test.','Apply the on-screen filters to the CSV file and prepare three sample orders.')],
   [t('Avec votre référent','With your B&M lead'),t('Vous désignez une personne du support pour tester le fichier vendredi. Le référent vérifie avec elle les résultats attendus.','You choose a support agent to test the file on Friday. Your lead reviews the expected results with them.')]],
  [t('Suivi','Progress'),t('Le point du vendredi','Friday’s review'),
   [t('Livré et testé','Delivered and tested'),t('Le fichier reprend les commandes payées et exclut les annulations. Le support a vérifié les deux cas.','The file includes paid orders and excludes cancellations. Support checked both cases.')],
   [t('Point à clarifier','Open question'),t('Pour une commande de 80 € remboursée à hauteur de 20 €, le fichier affiche encore 80 €.','An €80 order still shows €80 in the file after a €20 refund.')],
   [t('Proposition du référent B&M','Your B&M lead recommends'),t('Afficher le montant net de 60 €. Si vous validez la règle, le développeur corrige le calcul et le support refait le test lundi.','Show the net amount of €60. If you approve the rule, the developer will update the calculation and support will retest on Monday.')]],
  [t('Passation','Handover'),t('La reprise par votre équipe','Handing over to your team'),
   [t('Règle validée','Agreed rule'),t('Le support confirme que la commande annulée est absente et que la commande partiellement remboursée affiche bien 60 €.','Support confirmed that the cancelled order is excluded and the partially refunded order now shows €60.')],
   [t('Éléments transmis','What you receive'),t('Le développeur laisse dans votre dépôt le code, les tests et la règle de calcul retenue.','The developer leaves the code, tests and agreed calculation in your repository.')],
   [t('Dernière vérification','Final check'),t('Votre équipe relance le test devant le référent, sans l’aide du consultant. Vous décidez de la mise en ligne.','Your lead watches your team repeat the test independently. You decide when to release.')]]
 ];
 return `<div class="cb-report" id="points-de-suivi">
  <div class="cb-report-top"><div>${g.file}<strong>${t('Exemple de suivi','Sample review')}</strong></div></div>
  <div class="cb-report-nav" role="group" aria-label="${t('Étapes de la mission','Engagement stages')}">${phases.map(([label],i)=>`<button data-period="${i}" aria-controls="period-${i}" aria-pressed="${i===1}">${label}</button>`).join('')}</div>
  <div aria-live="polite" class="cb-paper">${phases.map(([,title,...notes],i)=>`<article id="period-${i}" ${i===1?'':'hidden'}>
    <div class="bm-file-label">${t('Mission type · Export de commandes','Sample assignment · Order export')}</div>
    <h3>${title}</h3>
    ${notes.map(([label,detail],j)=>`<div class="cb-note">${[g.code,g.check,g.right][j]}<div><h4>${label}</h4><p>${detail}</p></div></div>`).join('')}
  </article>`).join('')}</div>
  <div class="cb-footnote"><button type="button" data-print>${g.print}<span>${t('Imprimer cette fiche','Print checklist')}</span></button></div>
 </div>`;
}

function follow(){
 const moments=[
  [t('Démarrage','Kickoff'),t('À quoi ressemblera la première livraison ?','What will the first delivery look like?'),t('Le référent réunit le développeur et votre équipe support. Ensemble, ils préparent le fichier attendu et conviennent du test à réaliser.','The lead brings your developer and support team together. They agree on the expected file and how to test it.')],
  [t('En mission','During the engagement'),t('Un écart de 20 € dans le fichier.','The file is off by €20.'),t('Avec le développeur, le référent retrouve la commande à l’origine de l’écart. Il vous soumet la règle à valider et organise un nouveau test avec le support.','Your lead and the developer trace the discrepancy to a single order. The lead asks you to confirm the calculation and arranges a retest with support.')],
  [t('Passation','Handover'),t('Qui maintiendra cet export demain ?','Who will maintain the export?'),t('Le référent demande à la personne qui reprend le code de reproduire le test sans l’aide du consultant. Elle peut encore lui poser ses questions avant son départ.','The lead asks the new owner to repeat the test independently while the specialist is still available for questions.')]
 ];
 return `<section class="cb-follow cb-section" id="suivi"><div class="cb-bound cb-split">
 <div class="cb-intro">${cap(t('Inclus dans chaque mission de renfort','Included with every specialist'))}
 <h2>${t('Un référent B&M,','A B&M lead,')} <em>${t('chaque semaine.','every week.')}</em></h2>
 <p>${t('Vous fixez les priorités. Entre deux points, votre référent aide le consultant à résoudre les difficultés techniques. Ensemble, vous examinez ce qui fonctionne, ce qui bloque et les décisions à prendre.','You set priorities. Between reviews, your lead helps the specialist work through technical issues. Together you review what works, what needs fixing and which decisions are yours.')}</p>
 <div class="bm-situations" aria-live="polite">${moments.map(([when,example,answer],i)=>`<div data-moment="${i}" ${i===1?'':'hidden'}><span>${t('Exemple','Example')}<i aria-hidden="true"> · </i>${when}</span><h3>${example}</h3><p>${answer}</p></div>`).join('')}</div>
 ${link('/a-propos/#interlocuteurs',t('Qui fait quoi chez B&M ?','Who does what at B&M?'),'text','right')}
 </div>
 ${report()}</div></section>`
}
function profilesSection(expanded=false){
 const rows=profileCatalog;
 return `<section class="cb-section cb-roles" id="outsourcing"><div class="cb-bound">
 ${cap(t('Exemples de missions','Sample assignments'))}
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
 [t('Renfort individuel','Individual specialist'),t('Un spécialiste rejoint votre équipe. Vous organisez le travail et validez les livraisons. Le référent B&M suit l’intégration et les points techniques.','One specialist joins your team. You manage the work and approve releases. Your B&M lead supports onboarding and technical reviews.'),profileURL(),t('Rechercher un profil','Find a specialist')],
 [t('Équipe dédiée','Dedicated team'),t('Plusieurs spécialistes interviennent sur un même projet. Vous définissez avec nous les rôles, les dépendances et les points de validation.','Several specialists work on the same project. Together we outline roles, dependencies and approval points.'),'/contact/?besoin=squad',t('Constituer une équipe','Build a team')]];
 return `<section id="formats" class="cb-section cb-compare"><div class="cb-bound">${cap(t('Formats de mission','Engagement models'))}<div class="cb-twins">${content.map(([title,p,url,btn],i)=>`<article><h2>${title}</h2><p>${p}</p>${link(url,btn,'text')}</article>`).join('')}</div></div></section>`
}
function aboutBand(){
 return `<section class="mv-overlap" id="implantation">
  <div class="cb-bound mv-local">
   <div class="mv-geo-title" data-kh-reveal>${cap(t('B&M Digital Consulting','B&M Digital Consulting'))}
    <h2>${t('Dubaï, Tunis, Paris.','Dubai, Tunis, Paris.')}<br>${t('Nos horaires en commun.','Shared working hours.')}</h2>
    <p>${t('B&M Digital Consulting est un cabinet de conseil IT basé à Dubaï. Nous travaillons avec des consultants en Europe et en Afrique du Nord, notamment en Tunisie. Avant l’entretien, nous vérifions leur langue de travail et les créneaux qu’ils peuvent partager avec vous.','B&M Digital Consulting is an IT consultancy based in Dubai. We work with specialists in Europe and North Africa, particularly Tunisia. Before the interview, we check their working language and the hours they can share with your team.')}</p>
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
 <h2>${t('Vous fixez le cap.','You set the direction.')} <em>${t('B&M pilote le produit.','We manage delivery.')}</em></h2>
 <p>${t('Nous organisons les priorités avec vous, précisons les critères de validation et animons les démonstrations. Vous gardez la décision sur les mises en production.','We help you prioritise, agree acceptance criteria and run demos. You decide when to release.')}</p>
 ${link('/contact/?besoin=autre&amp;pilotage=bm',t('Discuter du pilotage','Discuss product leadership'),'dark')}
 <div class="product-example"><h3>${t('Pour un projet IA','For AI projects')}</h3>
 <p>${t('Quelles sources autoriser ? Quand faire valider une réponse par un humain ? Nous fixons ces règles avec vos équipes avant les premiers tests.','Which sources can the model use? When should a person check its answers? We agree these rules with your team before testing begins.')}</p>
 ${link('/services/intelligence-artificielle/',t('Notre approche IA','Our AI practice'),'text','right')}</div>
 </div></div></section>`
}
function option(){
 return `<section class="cb-section cb-product" id="pilotage"><div class="cb-bound cb-split">
 <div class="cb-intro">${cap(t('Pilotage produit en option','Optional product leadership'))}
 <h2>${t('Vous voulez déléguer','Want us to manage')} <br>${t('le pilotage ?','product delivery?')}</h2>
 <p>${t('Si vous le souhaitez, B&M prépare les priorités avec vous, rédige les critères de validation et organise les démonstrations. Vous gardez la décision sur les mises en production.','B&M can help you set priorities, write acceptance criteria and organise demos. You decide when to release.')}</p>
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
 <p>${about?t('Fondé en 2022, notre cabinet aide les startups et les PME à renforcer leurs équipes et à développer leurs logiciels. Nous sélectionnons des consultants en Europe et en Afrique du Nord, notamment en Tunisie, et les encadrons pendant leur mission.','Founded in 2022, our consultancy helps startups and small businesses grow their teams and build software. We source specialists in Europe and North Africa, particularly Tunisia, and support them throughout the engagement.'):t('Nous partons du travail que vous voulez confier. Pour chaque candidat, nous vérifions les compétences, la disponibilité et les horaires avant de vous proposer un entretien. Vous choisissez la personne et un référent B&M suit sa mission.','We start with the work you need done. We check skills, availability and working hours before proposing an interview. You choose the specialist and a B&M lead supports them throughout the assignment.')}</p>
 <div class="cb-actions">${about?link('/contact/',t('Parler à B&M','Talk to B&M')):link('#outsourcing',t('Explorer les profils','Explore roles'),'primary','down')}${about?places():link('#formats',t('Les formats','Compare options'),'ghost','down')}</div></div></section>`
}
function steps(){
 const list=[
 [t('Cadrer le besoin','Define the role'),t('Nous précisons le premier livrable, les outils et l’autonomie attendue. Vous rencontrez le consultant et convenez du tarif, de la durée et du démarrage avant de vous engager.','We agree on the first deliverable, tools and level of independence. You meet the specialist and agree on the rate, duration and start date before committing.')],
 [t('Préparer l’arrivée','Prepare onboarding'),t('Nous identifions avec vous les accès, les interlocuteurs et le premier objectif. Votre référent échange avec le consultant et vous pour vérifier que chacun dispose des informations utiles.','We agree on access, key contacts and a first goal. Your lead checks with you and the consultant that everyone has what they need.')],
 [t('Suivre le travail','Review progress'),t('Chaque semaine, le référent examine avec vous ce qui a été livré et ce qui reste à tester. Pour chaque blocage, vous savez qui intervient et quand vérifier le résultat.','Each week, your lead reviews what was delivered and what still needs testing with you. For each blocker, you know who will act and when to review the outcome.')],
 [t('Résoudre un désaccord','Resolve disagreements'),t('Si la collaboration se complique, le référent échange séparément avec vous et le consultant. Vous convenez ensuite d’un changement concret et d’une date pour en mesurer l’effet.','If the collaboration runs into trouble, your lead speaks separately with you and the consultant. Together you agree on a specific change and a date to review the outcome.')],
 [t('Organiser la passation','Arrange handover'),t('En fin de mission, le consultant transmet le travail et les éléments de documentation convenus. Le référent recense avec vous les questions encore ouvertes.','At the end of the engagement, the consultant hands over the work and agreed documentation. The lead reviews outstanding issues with you.')]];
 return `<section id="suivi-mission" class="cb-section cb-steps-area"><div class="cb-bound cb-split"><div class="cb-intro">${cap(t('Suivi de mission','Ongoing support'))}<h2>${t('Le rôle de votre référent.','What your B&M lead does.')}</h2><p>${t('Vous définissez les priorités et validez les livraisons. B&M accompagne la personne qui rejoint votre équipe et suit les actions convenues.','You set priorities and approve releases. B&M supports the person joining your team and follows up on agreed actions.')}</p>${link('/#points-de-suivi',t('Voir un exemple de suivi','See a sample review'),'text','right')}</div>
 <ol id="demarrage">${list.map(([title,copy],i)=>`<li><small>0${i+1}</small><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}</ol></div></section>`;
}
const wrap=body=>`<div class="cb">${body}</div>`;
function closeHome(){
 return `<section class="cb-get home-close"><div class="cb-bound">
 <div>${cap(t('Premier échange','Get in touch'))}
 <h2>${t('Que voulez-vous','What do you need')}<br>${t('livrer en premier ?','to deliver first?')}</h2>
 <p>${t('Décrivez le travail en attente et votre échéance. Lors du premier échange, nous précisons avec vous le profil, son autonomie et le budget à prévoir.','Tell us what needs doing and when. On our first call, we discuss the skills you need, the level of independence and the budget.')}</p>
 <div class="cb-actions">${link('/contact/',t('Décrire mon besoin','Tell us what you need'),'dark')}${channels()}</div></div>
 <div class="closing-art" aria-hidden="true">${glyph(2)}</div>
 </div></section>`
}
export function renfortHome(){return wrap(hero()+follow()+paths()+specialties()+homeProduct()+aboutBand()+journal(true)+closeHome())}
export function renfortProfiles(){return wrap(banner(false)+stack()+profilesSection(true)+compare()+steps()+option()+questions()+end())}
export function renfortAbout(){return wrap(banner(true)+people()+network()+questions()+end())}

function people(){
 const people=[
 [t('Votre consultant','Your specialist'),t('Il travaille dans vos outils, participe à vos réunions et vous montre ses livraisons. Il documente ses choix pour que votre équipe puisse reprendre le travail.','They use your tools, join your meetings and show you what they’ve delivered. They document their decisions so your team can take over.')],
 [t('Votre référent B&M','Your B&M lead'),t('Il prépare l’arrivée du consultant avec vous et vérifie les livrables chaque semaine. En cas de difficulté technique, il mobilise la personne qui peut aider le consultant et vérifie que le travail reprend.','Your lead plans onboarding with you. Each week, they check deliverables and flag issues. If the specialist needs technical help, your lead arranges it and checks the issue is resolved.')],
 [t('Vous et votre équipe','You and your team'),t('Vous choisissez la personne, fixez les priorités et validez les livraisons. Vous pouvez aussi nous confier la préparation des priorités et des démonstrations avec l’option de pilotage produit.','You select the specialist, set priorities and approve releases. With optional product leadership, we can also prepare priorities and organise demos for you.')]];
 return `<section class="cb-section bm-people" id="interlocuteurs"><div class="cb-bound cb-split">
  <div class="cb-intro">${cap(t('Notre façon de travailler','How we work'))}
   <h2>${t('Avec qui allez-vous travailler ?','Who will you work with?')}</h2>
   <p>${t('Chez B&M, nous développons aussi des logiciels. Cette expérience nous sert dès le premier échange. Avant de parler de CV ou de technologies, nous vous demandons…','At B&M we also build software. That experience shapes our first conversation. Before discussing CVs or technology, we ask…')}</p>
   <blockquote>${t('« Qu’est-ce que votre équipe doit pouvoir faire après la première livraison ? »','“What should your team be able to do after the first delivery?”')}</blockquote>
   ${link('/#suivi',t('Voir un exemple de suivi','See a sample review'),'text',null)}
  </div>
  <div class="bm-owners">${people.map(([title,text])=>`<article data-kh-reveal><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
 </div></section>`
}
function network(){
 const areas=[
 [t('Dubaï','Dubai'),t('B&M y est basée. Vous convenez avec votre référent des responsabilités et du rythme des échanges pendant la mission.','Our home base. You and your lead agree on responsibilities and how often to meet during the engagement.')],
 ['Europe',t('Nous recherchons les compétences adaptées à votre environnement et vérifions la langue de travail et les contraintes horaires.','We source skills that match your environment and check working language and scheduling requirements.')],
 [t('Afrique du Nord','North Africa'),t('Notre recherche inclut la Tunisie. Nous examinons la façon dont le consultant documente ses choix et collabore à distance.','Our search includes Tunisia. We review how the consultant documents decisions and collaborates remotely.')]];
 return `<section class="cb-section cb-regions"><div class="cb-bound">
 <div class="cb-title"><h2>${t('Notre réseau, vos horaires.','Our network, your schedule.')}</h2><p>${t('Les horaires de Paris et de Tunis vous donnent deux repères pour organiser les échanges avec un consultant à distance.','Use local times in Paris and Tunis as reference points when scheduling calls with a remote specialist.')}</p></div>
 <div class="cb-locations">${areas.map(([title,copy],i)=>`<div><small>${title}</small><div class="cb-clock"><b>${[t('Dubaï','Dubai'),'Paris','Tunis'][i]}</b><time data-city="${['Asia/Dubai','Europe/Paris','Africa/Tunis'][i]}"></time></div><p>${copy}</p></div>`).join('')}</div></div></section>`
}

function interview(slug){
 return ({
  'developpeur-fullstack':{
   stack:'React · TypeScript · Node.js',
   scope:t('Ajouter un espace client à votre logiciel, de l’écran de connexion aux règles d’accès à chaque dossier.','Add a customer portal to your software, from the sign-in screen to the access rules for each file.'),
   question:t('Comment vérifier qu’un utilisateur ne peut consulter que les dossiers de son entreprise ?','How do you check that users can only see records belonging to their company?'),
   check:t('Le candidat explique où contrôler les droits et comment tester le refus d’accès depuis une autre entreprise.','The candidate explains where to enforce permissions and how to test access from a different company.')
  },
  'data-engineer':{
   stack:'Python · SQL · PostgreSQL',
   scope:t('Réconcilier les ventes de votre boutique et de votre logiciel de gestion, puis automatiser les contrôles.','Reconcile sales between your store and your management software, then automate the checks.'),
   question:t('Comment relancer un import sans compter deux fois une vente ?','How can we rerun an import without counting a sale twice?'),
   check:t('Le candidat identifie une clé commune aux commandes et explique comment contrôler le total après un second import.','The candidate identifies a common order key and explains how to check the total after a second import.')
  },
  'ingenieur-ia':{
   stack:'Python · PyTorch · RAG',
   scope:t('Créer un assistant pour votre support et tester ses réponses sur les questions de vos utilisateurs.','Build an assistant for your support team and test its answers to questions your users ask.'),
   question:t('Comment détecter une réponse plausible que les sources ne confirment pas ?','How would you detect a plausible answer that is unsupported by the sources?'),
   check:t('Le candidat propose des questions dont la documentation ne contient pas la réponse et vérifie que l’assistant sait le signaler.','The candidate suggests questions the documents cannot answer and checks whether the assistant flags missing information.')
  }
 })[slug];
}
function questions(){
 const items=[
  [t('Que saura-t-on avant de s’engager ?','What will we know before committing?'),t('Nous précisons avec vous le rôle, la disponibilité, les horaires communs, le tarif et la durée envisagée. Vous rencontrez le consultant avant de confirmer la mission.','We discuss the role, availability, overlapping hours, rate and expected duration. You meet the specialist before confirming the engagement.')],
  [t('Le suivi est-il inclus ?','Is ongoing support included?'),t('Oui. Un référent B&M accompagne le consultant et fait le point avec vous chaque semaine. Le pilotage produit est une option si vous souhaitez aussi nous confier la préparation des priorités, des tests de validation et des démonstrations.','Yes. Your B&M lead supports the specialist and meets with you weekly. Product leadership is optional if you also want us to prepare priorities, acceptance tests and demos.')],
  [t('Qui fixe les priorités ?','Who sets priorities?'),t('En renfort, votre équipe organise le travail et valide les livraisons. Si vous choisissez le pilotage produit, nous précisons avec vous les décisions déléguées.','When you add a specialist, your team organises work and approves releases. For product leadership, we agree which decisions you delegate.')],
  [t('Quand la mission peut-elle commencer ?','When can a specialist start?'),t('Nous confirmons une date avec vous après avoir vérifié la disponibilité du profil et les conditions de démarrage.','We confirm a date after checking the consultant’s availability and onboarding requirements.')],
  [t('Que se passe-t-il si la collaboration se complique ?','What if collaboration becomes difficult?'),t('Le référent échange séparément avec vous et le consultant. Ensemble, vous convenez des ajustements et du prochain point pour en vérifier les effets.','The lead speaks separately with you and the consultant. Together you agree on adjustments and a date to review whether they helped.')],
  [t('Peut-on associer plusieurs profils ?','Can we combine roles?'),t('Oui. Un data engineer peut préparer vos données pendant qu’un développeur full stack construit l’application. Un ingénieur IA intervient si votre projet le nécessite.','Yes. A data engineer can prepare your data while a full-stack developer builds the application. An AI engineer can join if the project calls for it.')]
 ];
 return `<section class="cb-section cb-faq"><div class="cb-split cb-bound"><h2>${t('Vos questions','Your questions')}<br><em>${t('avant de démarrer.','before starting.')}</em></h2><div>${items.map(([q,a])=>`<details><summary>${q}${g.plus}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}

