import {profileCatalog} from './talent-studio.mjs';
import {readFileSync} from 'node:fs';

// Each text pair is also exported to the existing English page generator.
export const english = {};
function t(fr,en){ english[fr] = en; return fr; }
const icon=(path,box='0 0 24 24')=>`<svg viewBox="${box}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const arrow=icon('<path d="M5 19 19 5M5 5h14v14"/>');
const down=icon('<path d="M12 3v18m-7-7 7 7 7-7"/>');
const plus=icon('<path d="M2 12h20M12 2v20"/>');
const flower='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="6.4" aria-hidden="true"><path d="M24 0v48M0 24h48M7 7l34 34m0-34L7 41"/></svg>';
const globe=icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/>');
const act=(href,label,style='fill',ico=arrow)=>`<a class="rn-action rn-${style}" href="${href}"><span>${label}</span>${ico}</a>`;
const label=txt=>`<div class="rn-label">${flower}<span>${txt}</span></div>`;
const region=()=>`<span class="rn-places">${globe}<span>${t('Dubaï','Dubai')}</span><i></i><span>Europe</span><i></i><span>${t('Afrique du Nord','North Africa')}</span></span>`;
const contactProfile = (slug='')=>'/contact/?besoin=profil'+(slug?'&amp;profil='+slug:'');
const brands={react:'React',nextdotjs:'Next.js',nodedotjs:'Node.js',typescript:'TypeScript',python:'Python',postgresql:'PostgreSQL',docker:'Docker',pytorch:'PyTorch'};
const logo=id=>readFileSync(new URL('../public/assets/technologies/'+id+'.svg',import.meta.url),'utf8').replace('role="img"','aria-hidden="true" fill="currentColor"').replace(/<title>.*?<\/title>/,'');
const stack=(items)=>items.map(id=>`<span>${logo(id)}${brands[id]}</span>`).join('');
const techs=()=>`<div class="rn-tools"><div class="rn-wrap"><span class="rn-techname">${t('Technologies','Technologies')}</span><div class="rn-logos">${stack(['react','nextdotjs','nodedotjs','typescript','python','postgresql','docker'])}</div></div></div>`;

const desk=()=>[
 [t('Le besoin','The brief'),t('Un paiement, deux factures.','One payment, two invoices.'),
 t('Un éditeur de logiciels veut renforcer son équipe pour fiabiliser la facturation. Une notification reçue deux fois suffit à créer un doublon.','A software company needs help making billing reliable. Receiving the same notification twice generates a duplicate invoice.'),
 [[t('Compétence recherchée','Required experience'),t('Un développeur back-end qui a déjà intégré des services de paiement.','A back-end developer with experience integrating payment services.')],[t('Question en entretien','Interview question'),t('« Comment traiter deux notifications identiques qui arrivent au même instant ? »','“How would you handle two identical notifications arriving at the same time?”')],[t('Ce que B&M vérifie','What B&M looks for'),t('Le candidat explique comment reconnaître un doublon et prouver par un test qu’une seule facture est créée.','The candidate explains how to detect duplicates and test that only one invoice is created.')]]],
 [t('Le suivi','Support'),t('Un accès manque pour tester.','A missing test account.'),
 t('Un seul paiement crée deux factures. Le développeur a reproduit le problème mais il lui manque un accès pour tester le correctif.','One payment generates two invoices. The developer reproduced the issue but needs access to a test environment to verify the fix.'),
 [[t('Le développeur','The developer'),t('Il prépare un test où deux notifications du même paiement arrivent au même instant.','They prepare a test in which two notifications for the same payment arrive at the exact same time.')],[t('Le référent B&M','The B&M lead'),t('Il suit la demande d’accès et vérifie avec le développeur que le test couvre bien les deux envois simultanés.','They follow up on the access request and check with the developer that the test covers simultaneous notifications.')],[t('Votre équipe','Your team'),t('Vous autorisez l’accès et donnez la priorité au correctif ou à la prochaine fonctionnalité.','You approve access and decide whether the fix or the next feature takes priority.')]]],
 [t('La décision','The decision'),t('Que reste-t-il à vérifier ?','What still needs testing?'),
 t('Deux notifications simultanées produisent désormais une seule facture en environnement de test. Reste à vérifier le cas des remboursements.','Two simultaneous notifications now generate a single invoice in the test environment. Refunds still need checking.'),
 [[t('Le développeur','The developer'),t('Il montre le résultat du test et documente les cas couverts.','They demonstrate the result and document which cases are covered.')],[t('Le référent B&M','The B&M lead'),t('Il reprend avec le développeur les points ouverts et confirme qui s’occupe du test de remboursement.','They review open issues with the developer and confirm who will test refunds.')],[t('Votre équipe','Your team'),t('Vous demandez ce dernier test avant de valider la mise en production.','You request the final test before approving the release.')]]]
];
const team=()=>[
 [t('Développeur fullstack','Full-stack developer'),t('Développement','Engineering'),'React · TypeScript · Node.js',t('Créer un espace client en préservant les droits d’accès existants.','Build a customer portal while preserving existing access controls.'),t('Comment vérifier qu’un utilisateur ne peut consulter que les dossiers de son entreprise ?','How do you check that users can only see records belonging to their company?'),['react','typescript','nodedotjs']],
 [t('Architecte cloud','Cloud architect'),t('Infrastructure','Infrastructure'),'Docker · Kubernetes · Terraform',t('Déployer une nouvelle version sans interrompre le service.','Release a new version while keeping the service available.'),t('Quel signal déclenche un retour en arrière et comment le tester avant la mise en production ?','What should trigger a rollback and how would you test it before a release?'),['docker']],
 ['Data engineer',t('Données','Data'),'Python · SQL · PostgreSQL',t('Réconcilier les ventes quand plusieurs sources remontent la même commande.','Reconcile sales when several sources report the same order.'),t('Comment rejouer un import sans compter deux fois une vente ?','How can we rerun an import without counting a sale twice?'),['python','postgresql']],
 [t('Ingénieur IA','AI engineer'),t('Intelligence artificielle','Artificial intelligence'),'Python · PyTorch · RAG',t('Aider le support à répondre à partir de la documentation du produit.','Help the support team answer questions using product documentation.'),t('Comment détecter une réponse plausible que les sources ne confirment pas ?','How would you detect a plausible answer that is unsupported by the sources?'),['python','pytorch']],
 ['Product Owner',t('Produit','Product'),t('Priorisation · Parcours · Recette','Prioritisation · User flows · Acceptance'),t('Réduire les abandons entre la création du compte et la première utilisation.','Reduce drop-off between sign-up and first use.'),t('Quelle hypothèse tester en premier et quel comportement observer ?','Which assumption would you test first and what behaviour would you look for?'),[]]
];

function hero(){
 return `<section class="rn-hero">
   <div class="rn-photo"><img fetchpriority="high" src="/assets/renfort-duo.webp" srcset="/assets/renfort-duo-sm.webp 760w, /assets/renfort-duo.webp 1402w" sizes="(max-width:760px) 100vw, 63vw" width="1402" height="1122" alt="${t('Illustration générée de deux développeurs au travail','Generated illustration of two developers at work')}"></div>
   <div class="rn-wrap rn-hero-grid"><div class="rn-lead">
   ${label(t('Renfort d’équipes tech','Engineering staff augmentation'))}
   <h1>${t('Un développeur','A developer')}<br>${t('dans votre équipe.','on your team.')}<br><em>${t('Un référent à ses côtés.','A lead by their side.')}</em></h1>
   <p>${t('B&M sélectionne votre développeur et assure son suivi humain et technique tout au long de la mission. Vous fixez les priorités.','B&M finds your developer and provides personal and technical support throughout the engagement. You set the priorities.')}</p>
   <div class="rn-actions">${act(contactProfile(),t('Trouver un développeur','Find a developer'))}${act('#suivi',t('Voir le suivi','See how it works'),'plain',down)}</div>
   </div>
   <div class="rn-lower">${region()}
    <a class="rn-peek" href="#exemple-paiements">
     <span class="rn-glyph">${icon('<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>')}</span>
     <span><small>${t('Exemple de mission','Sample engagement')}</small><strong>${t('Back-end & paiements','Back end & payments')}</strong></span>${down}
    </a>
   </div></div>
 </section>${techs()}`;
}
function mission(){
 const d=desk();
 return `<section class="rn-section rn-follow" id="suivi"><div class="rn-wrap rn-two">
 <div>${label(t('Suivi de mission inclus','Support included'))}
 <h2>${t('Et après','What happens')}<br><em>${t('son arrivée ?','after day one?')}</em></h2>
 <p class="rn-summary">${t('Votre référent prépare l’intégration, fait le point avec le développeur et votre équipe, puis suit chaque difficulté jusqu’à sa résolution.','Your B&M lead prepares onboarding, checks in with the developer and your team, and follows each issue through to resolution.')}</p>
 ${act('/profils-et-squads/#suivi-mission',t('Découvrir le rôle du référent','Explore the role of your lead'),'line')}
 </div>
 <div class="rn-journal" id="exemple-paiements" data-switch>
 <div class="rn-meta"><span>${t('Exemple fictif','Fictional example')}</span><span>${t('SaaS / Paiements','SaaS / Payments')}</span></div>
 <div class="rn-tabs" role="group" aria-label="${t('Étapes de la mission','Engagement stages')}">${d.map(([tab],i)=>`<button type="button" aria-controls="journal-${i}" aria-pressed="${i===1}"><b>0${i+1}</b><span>${tab}</span></button>`).join('')}</div>
 <div aria-live="polite">${d.map(([,title,desc,rows],i)=>`<article id="journal-${i}" ${i!==1?'hidden':''}><h3>${title}</h3><p>${desc}</p><dl>${rows.map(([key,val],j)=>`<div class="${j===1&&i?'rn-mine':''}"><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl></article>`).join('')}</div>
 </div>
 </div></section>`
}
function catalogue(expanded=false){
 const data=team();
 return `<section class="rn-section rn-profiles" id="outsourcing"><div class="rn-wrap">
 ${label(t('Les profils IT','IT roles'))}
 <div class="rn-heading"><h2>${t('Qui vous manque','Who’s missing')} <em>${t('dans l’équipe ?','from your team?')}</em></h2>
 <p>${t('Nous partons d’un problème à résoudre pour définir le profil et les questions à poser en entretien.','We start with a problem you need to solve and use it to shape the role and interview questions.')}</p></div>
 <div class="rn-catalogue" data-profiles-list>
 ${data.map(([name,,stack,scope,question],i)=>{
 const slug=profileCatalog[i].slug;
 return `<details id="${slug}" ${i===0?'open':''}><summary><small>0${i+1}</small><strong>${name}</strong><span>${stack}</span>${plus}</summary>
 <div class="rn-detail"><div><div class="rn-minititle">${t('Exemple de mission','Sample engagement')}</div><p>${scope}</p>${act(contactProfile(slug),t('Rechercher ce profil','Find this profile'),'line')}</div>
 <div class="rn-question"><div class="rn-minititle">${t('En entretien','Interview question')}</div><p>${question}</p>${expanded?`<div class="rn-minititle rn-verify">${t('Ce que nous vérifions','What we check')}</div><p>${evaluation(i)}</p>`:''}</div></div>
 </details>`;
 }).join('')}
 </div>
 <div class="rn-more">${act('/contact/?besoin=profil',t('Je cherche une autre expertise','I need another skill set'),'plain')}${expanded?act('#formats',t('Comparer les formats de mission','Compare engagement models'),'plain'):act('/profils-et-squads/#outsourcing',t('Voir nos critères de sélection','See how we assess candidates'),'plain')}</div>
 </div></section>`
}
function city(about=false){
 return `<section class="rn-city ${about?'rn-city-main':''}"><img width="1942" height="809" src="/assets/renfort-dubai.webp" srcset="/assets/renfort-dubai-sm.webp 760w, /assets/renfort-dubai.webp 1942w" sizes="100vw" alt="${t('Illustration de Dubaï en noir et blanc','A black and white illustration of Dubai')}" ${about?'':'loading="lazy"'}>
 <div class="rn-wrap">${label('B&M Digital Consulting')}
 <${about?'h1':'h2'}>${t('Basés à Dubaï,','Based in Dubai,')}<br><em>${t('connectés à l’Europe','connected to Europe')}<br>${t('et à l’Afrique du Nord.','and North Africa.')}</em></${about?'h1':'h2'}>
 <p>${t('Nous recherchons des développeurs en Europe et en Afrique du Nord, notamment en Tunisie. Avec vous, nous convenons de la langue de travail, des horaires communs et du rythme des échanges.','We source developers in Europe and North Africa, particularly in Tunisia. Together, we agree on the working language, shared hours and check-ins.')}</p>
 ${about?region():act('/a-propos/',t('Découvrir B&M','About B&M'),'line')}
 </div></section>`
}
function extra(){
 return `<section class="rn-section rn-extra"><div class="rn-wrap rn-two">
 <div>${label(t('En option','Optional'))}<h2>${t('Pilotage produit','Product leadership')}<br><em>${t('et expertise IA.','and AI expertise.')}</em></h2>
 <p class="rn-summary">${t('Vous souhaitez déléguer une partie du pilotage ? Un responsable produit B&M peut organiser les priorités avec vous, définir les critères de validation et préparer les démonstrations.','Want to delegate part of the product work? A B&M product lead can help prioritise tasks, define acceptance criteria and prepare demos.')}</p>
 ${act('/contact/?besoin=autre&amp;pilotage=bm',t('Parler du pilotage','Discuss product leadership'),'line')}</div>
 <div class="rn-example"><span class="rn-minititle">${t('Exemple fictif / Assistant IA','Fictional example / AI assistant')}</span>
 <h3>${t('Quand l’assistant doit-il passer la main ?','When should the assistant hand over?')}</h3>
 <p>${t('Un client demande un remboursement. Le produit doit permettre de retrouver la règle applicable, de citer la source et de transmettre le dossier à une personne en cas de doute.','A customer asks for a refund. The product needs to find the relevant policy, cite the source and refer uncertain cases to a person.')}</p>
 ${act('/services/intelligence-artificielle/',t('Explorer les projets IA','Explore AI projects'),'plain')}</div>
 </div></section>`
}
function build(){
 return `<section class="rn-section rn-build"><div class="rn-wrap rn-two">
 <div>${label(t('Développement sur mesure','Custom software'))}
 <h2>${t('Un produit entier','A whole product')}<br><em>${t('à nous confier ?','to build?')}</em></h2>
 <p class="rn-summary">${t('Pour une application web ou mobile, un logiciel métier ou une automatisation, notre équipe peut prendre en charge le projet, du cadrage à la mise en service.','For a web or mobile app, business software or automation, our team can take your project from discovery through to launch.')}</p>
 ${act('/solutions-sur-mesure/',t('Voir les services sur mesure','Explore custom services'),'line')}</div>
 <a class="rn-work" href="/realisations/exemple-web/"><img src="/assets/project-web-demo.svg" width="1440" height="900" loading="lazy" alt="${t('Aperçu de l’application de gestion de demandes','Preview of the request management app')}"><span>${t('Atelier web · Démonstration sur données fictives','Web workspace · Demo using sample data')}${arrow}</span></a>
 </div></section>`
}
function close(){
 return `<section class="rn-end"><div class="rn-wrap">${flower}<h2>${t('Quel rôle cherchez-vous à pourvoir ?','Which role do you need to fill?')}</h2>${act(contactProfile(),t('Décrire mon besoin','Describe my needs'),'black')}</div></section>`
}
const wrap=body=>`<div class="rn">${body}</div>`;
export function renfortHome(){return wrap(hero()+mission()+catalogue()+city()+extra()+build()+close())}

function formats(){
 const entries=[
 [t('Renfort individuel','One developer'),t('Vous cherchez une compétence précise. Le développeur rejoint vos outils, vos rituels et votre responsable technique. Vous validez son travail.','You need a specific skill. The developer joins your tools, routines and technical lead. You approve their work.'),contactProfile(),t('Chercher un profil','Find a developer')],
 [t('Équipe dédiée','Dedicated team'),t('Vous avez un chantier à confier à plusieurs spécialistes. Nous définissons les rôles, la coordination et les points de validation avec vous.','You need several specialists for a project. We agree on roles, coordination and approval points with you.'),'/contact/?besoin=squad',t('Constituer une équipe','Build a team')]];
 return `<section class="rn-section rn-formats" id="formats"><div class="rn-wrap">
 ${label(t('Formats de mission','Engagement models'))}<h2>${t('Un profil ou','One specialist or')} <em>${t('une équipe ?','a team?')}</em></h2>
 <div class="rn-two">${entries.map(([title,copy,href,action],i)=>`<article><h3>${title}</h3><p>${copy}</p>${act(href,action,'line')}</article>`).join('')}</div>
 </div></section>`
}
function support(){
 const stages=[
 [t('Préparer l’arrivée','Get ready for day one'),t('Vous nommez un interlocuteur et fixez un premier objectif. Le référent B&M liste avec le développeur les accès et les documents à prévoir.','You name a contact and set the first goal. The B&M lead and developer identify access and documentation needs.')],
 [t('Suivre l’intégration','Support onboarding'),t('Le référent échange avec le développeur sur sa prise de poste et sollicite votre retour. Vous convenez ensemble du rythme des points.','The lead checks in with the developer about onboarding and asks you for feedback. Together you agree on a schedule.')],
 [t('Lever les blocages','Remove blockers'),t('Un accès tarde ou une consigne manque de précision ? Le référent identifie qui peut débloquer le sujet et suit la prochaine action avec vous.','Missing access or unclear requirements? The lead identifies who can help and follows up on the next step with you.')],
 [t('Préparer la transmission','Plan the handover'),t('Avec votre équipe, nous dressons le bilan et convenons des éléments à transmettre, des sujets encore ouverts et des prochaines décisions.','We review progress with your team and agree on handover materials, open issues and the next decisions.')]];
 return `<section class="rn-section rn-support" id="suivi-mission"><div class="rn-wrap rn-two">
 <div>${label(t('Suivi inclus','Support included'))}<h2>${t('Votre référent,','Your B&M lead,')}<br><em>${t('du début à la fin.','from start to finish.')}</em></h2>
 <p class="rn-summary">${t('Le suivi humain et technique accompagne chaque mission. Votre équipe fixe les priorités et décide de ce qui peut être livré.','Each engagement includes personal and technical support. Your team sets priorities and decides what can ship.')}</p>
 ${act('/#suivi',t('Voir un exemple de suivi','See an example of our support'),'line')}</div>
 <ol id="demarrage">${stages.map(([title,desc],i)=>`<li><small>0${i+1}</small><div><h3>${title}</h3><p>${desc}</p></div></li>`).join('')}</ol>
 </div></section>`
}
export function renfortProfiles(){
 return wrap(`<section class="rn-section rn-banner"><div class="rn-wrap rn-two"><div>
 ${label(t('Profils & équipes','Developers & teams'))}<h1>${t('Le bon profil','The right fit')}<br><em>${t('pour votre produit.','for your product.')}</em></h1>
 <div class="rn-actions">${act(contactProfile(),t('Décrire mon besoin','Describe my needs'))}${act('#outsourcing',t('Voir les profils','Explore roles'),'plain',down)}</div>
 </div><aside class="rn-sheet"><div class="rn-meta"><span>${t('Fiche de recherche','Search brief')}</span><span>${t('Exemple fictif','Fictional example')}</span></div>
 <h2>${t('Développeur fullstack','Full-stack developer')}</h2><p>${t('Une plateforme SaaS ouvre un espace en libre-service pour les équipes de ses clients.','A SaaS platform is adding a self-service portal for its customers’ teams.')}</p>
 <dl><div><dt>${t('Environnement','Stack')}</dt><dd>React, Node.js, PostgreSQL</dd></div><div><dt>${t('À vérifier','What to check')}</dt><dd>${t('Expérience de la gestion des droits entre plusieurs entreprises.','Experience managing access across multiple organisations.')}</dd></div><div><dt>${t('Premier objectif','First goal')}</dt><dd>${t('Ouvrir les invitations aux utilisateurs d’une entreprise pilote.','Enable user invitations for one pilot customer.')}</dd></div></dl></aside>
 </div></section>`+catalogue(true)+formats()+support()+extra()+questions()+close())
}
function evaluation(i){
 return [
  t('Le candidat décrit un test où deux entreprises tentent de consulter le même dossier. Il explique où le refus doit intervenir.','The candidate describes a test where two companies try to access the same record and explains where access should be denied.'),
  t('Le candidat propose un seuil d’erreur mesurable et explique comment restaurer la version précédente.','The candidate suggests a measurable error threshold and explains how to restore the previous release.'),
  t('Le candidat identifie une clé commune aux commandes et explique comment contrôler le total après un second import.','The candidate identifies a common order key and explains how to check the total after a second import.'),
  t('Le candidat propose des questions dont la documentation ne contient pas la réponse et vérifie que l’assistant sait le signaler.','The candidate suggests questions the documents cannot answer and checks whether the assistant flags missing information.'),
  t('Le candidat relie une étape du parcours à un comportement observable et définit à l’avance la décision que le test doit éclairer.','The candidate links a user journey step to an observable behaviour and defines the decision the test should inform.')
 ][i];
}
function questions(){
 const items=[
  [t('Qui fixe les priorités ?','Who sets priorities?'),t('En renfort, votre équipe organise le travail et valide les livraisons. Si vous choisissez le pilotage produit, nous précisons avec vous les décisions déléguées.','When you add a developer, your team organises work and approves releases. For product leadership, we agree which decisions you delegate.')],
  [t('Quand la mission peut-elle commencer ?','When can a developer start?'),t('Nous confirmons une date avec vous après avoir vérifié la disponibilité du profil et les conditions de démarrage.','We confirm a date after checking the developer’s availability and onboarding requirements.')],
  [t('Que se passe-t-il si la collaboration se complique ?','What if collaboration becomes difficult?'),t('Le référent échange séparément avec vous et le développeur. Ensemble, vous convenez des ajustements et du prochain point pour en vérifier les effets.','The lead speaks separately with you and the developer. Together you agree on adjustments and a date to review whether they helped.')],
  [t('Et si le profil recherché ne figure pas ici ?','What if the role I need is not listed?'),t('Indiquez la technologie, le contexte et la première tâche à réaliser. Nous étudions aussi les besoins spécifiques, notamment en ERP, SAP ou Salesforce.','Tell us the technology, context and first task. We also review specialist needs, including ERP, SAP and Salesforce.')]
 ];
 return `<section class="rn-section rn-faq"><div class="rn-two rn-wrap"><h2>${t('Vos questions','Your questions')}<br><em>${t('avant de démarrer.','before starting.')}</em></h2><div>${items.map(([q,a])=>`<details><summary>${q}${plus}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}
export function renfortAbout(){
 const topics=[
 [t('Dubaï','Dubai'),t('B&M Digital Consulting est basée à Dubaï. Votre référent coordonne les échanges avec le développeur et votre responsable technique.','B&M Digital Consulting is based in Dubai. Your B&M lead coordinates with the developer and your technical lead.')],
 ['Europe',t('La recherche tient compte de vos horaires, de la langue de travail et des contraintes de votre équipe produit en Europe.','Our search takes into account working hours, language and the constraints of your product team in Europe.')],
 [t('Afrique du Nord','North Africa'),t('Nous recherchons notamment en Tunisie des développeurs habitués à travailler à distance. Les langues et la disponibilité sont vérifiées pour chaque mission.','We source developers experienced in remote work in Tunisia and across the region. We check language skills and availability for each engagement.')]];
 return wrap(city(true)+`<section class="rn-section rn-network"><div class="rn-wrap">${label(t('Notre organisation','How we work'))}
 <h2>${t('Une recherche menée','One search across')} <em>${t('sur plusieurs marchés.','multiple markets.')}</em></h2>
 <div class="rn-locations">${topics.map(([title,desc])=>`<div><h3>${title}</h3><p>${desc}</p></div>`).join('')}</div>
 </div></section>`+support()+extra()+close())
}
