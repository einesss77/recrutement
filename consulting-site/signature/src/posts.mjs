// Each line pairs one French text node with its English counterpart.
export const journalEnglish = {};
export function tr(fr, en) {
  journalEnglish[fr] = en;
  return fr;
}
function post(clip, slug, copy) {
  const rows = copy.trim().split('\n').map(line => {
    const [fr, en] = line.trim().split('|');
    if (!fr || !en) throw Error('Missing translation in '+slug);
    return tr(fr, en);
  });
  const [category,title,lead,...body] = rows;
  const beats=body.splice(0,3);
  const takeaway=body.splice(-2);
  if (body.length%3) throw Error('Incomplete article '+slug);
  const parts=[];
  while(body.length) parts.push(body.splice(0,3));
  return {clip, path:'/blog/'+slug+'/', category, title, lead, beats, parts, takeaway};
}

export const posts = [
post('brief','premiere-semaine-developpeur',`
Intégration|Onboarding
Que confier à un développeur la première semaine ?|What should a developer tackle in week one?
Une bonne première tâche permet de voir comment le développeur travaille et où votre équipe risque de le ralentir. Prenons le cas d’un export de commandes.|A good first task shows how a developer works and where your team may slow them down. Consider a simple order export.
Un développeur arrive lundi.|A developer joins on Monday.
Vendredi, que pourra-t-il vous montrer ?|What can they show you on Friday?
Choisissez une tâche qu’un utilisateur peut tester.|Pick a task a user can test.
Partez du geste qui agace un utilisateur|Start with a frustrating task
Une responsable des opérations télécharge toutes les commandes puis efface à la main celles qui ont été annulées. Demandez-lui de refaire le geste devant le développeur sur quelques commandes de test. Où vérifie-t-elle le statut ? Que fait-elle d’une commande remboursée en partie ?|An operations lead downloads every order and manually deletes cancellations. Ask her to walk the developer through a few test orders. Where does she check the status? What happens to a partially refunded order?
Vous pouvez maintenant écrire une consigne précise. Quand la responsable filtre les commandes payées, le fichier doit reprendre exactement la liste affichée. Les colonnes et leur ordre restent identiques pour que son tableur continue de fonctionner.|You can now write a precise brief. When the lead filters for paid orders, the file must match the list on screen. Keep the columns in the same order so her spreadsheet still works.
Réservez deux courts créneaux avant son arrivée|Book two short sessions before day one
Le lundi, une personne de l’équipe montre comment lancer le projet et les tests. Elle reste joignable pour la première demande de revue. Le vendredi, la responsable des opérations essaie le nouvel export avec le même jeu de données.|On Monday a teammate demonstrates how to run the project and its tests. They stay available for the first review request. On Friday the operations lead tries the new export with the same test data.
Si l’environnement de test manque le lundi, le référent peut faire préparer le fichier attendu avec les opérations. Il note qui doit débloquer l’accès et à quelle heure il relancera la demande. Le développeur a déjà un exemple auquel comparer son résultat.|If the test environment is unavailable on Monday, the lead can work with operations to prepare the expected file. They record who can grant access and when to follow up. The developer already has a reference to check against.
Faites la démonstration à deux|Let the user drive the demo
Vendredi, laissez la responsable manipuler le filtre et ouvrir le fichier. Demandez ensuite au développeur de retirer toutes les commandes payées du jeu de test. Le fichier vide garde-t-il ses en-têtes ? C’est souvent là que la règle mérite une précision.|On Friday let the lead use the filter and open the file. Then ask the developer to remove all paid orders from the test data. Does the empty file still contain its headers? That question may reveal a missing requirement.
Pour décider de la suite, distinguez ce que le consultant a livré de ce qu’il attend encore de vous. Si la revue est restée en attente trois jours, commencez par désigner un second relecteur pour la semaine suivante.|Separate what the specialist delivered from what they still need from you. If the review sat in a queue for three days, start by assigning a second reviewer for next week.
Le brief à reprendre lundi|A brief for Monday
Vendredi, [utilisateur] essaiera [action] sur [jeu de test]. Le résultat attendu est [exemple]. [Prénom] relit le code. En cas de blocage, [référent] organise la suite avant [heure].|On Friday, [user] will try [action] on [test data]. The expected result is [example]. [Name] reviews the code. If something blocks the work, [lead] will arrange the next step by [time].
`),
post('revue','suivi-mission',`
Management|Management
Une livraison prend du retard. Que décider vendredi ?|A delivery is running late. What do you decide on Friday?
« On a presque fini » ne vous dit pas si vous pouvez ouvrir le produit à vos clients. Voici comment transformer le point de mission en une décision que chacun pourra appliquer.|“Nearly finished” does little to tell you whether customers can start using a product. Turn a check-in into a decision everyone can act on.
La livraison de vendredi est menacée.|Friday’s release is at risk.
Demandez à voir ce qui fonctionne déjà.|Ask to see what works today.
Que pouvez-vous décaler sans gêner le client ?|What can wait without getting in the customer’s way?
Remplacez le pourcentage par une démonstration|Trade the percentage for a demo
Imaginons un portail de prise de rendez-vous. La réservation fonctionne, la confirmation arrive par mail, mais le lien pour déplacer le rendez-vous échoue. Dire que le portail est terminé à 90 % masque le seul point qui intéresse le support.|Imagine a booking portal. A customer can book and receive an email, but the rescheduling link fails. Calling the portal 90% complete hides the one issue the support team needs to know about.
Le référent demande une démonstration avec un compte de test. Il note le parcours qui passe, l’étape qui échoue et les clients concernés. Le responsable produit peut alors apprécier l’impact réel du retard.|The lead asks for a demo with a test account. They note which steps work, where the flow fails and which customers are affected. The product lead can now judge the impact of the delay.
Chiffrez le travail que vous déplacez|Estimate the work you move elsewhere
Une sortie limitée vendredi semble possible si le support traite les changements manuellement. Avant de choisir, demandez combien de changements il peut absorber. Dans cet exemple, huit demandes à dix minutes chacune représentent une heure et vingt minutes de travail par jour.|A limited launch on Friday might work if support handles changes manually. Before deciding, ask how many changes the team can handle. In this example, eight requests at ten minutes each add up to an hour and twenty minutes of work a day.
Si cette capacité existe, vous pouvez ouvrir à quelques utilisateurs et remplacer le lien cassé par une consigne claire. Si le support est déjà saturé, une ouverture plus tardive peut coûter moins cher à l’équipe.|If that capacity exists, invite a few users and replace the broken link with clear instructions. If support is already stretched, a later launch may cost the team less.
Fixez la condition de sortie du mode provisoire|Agree when the workaround ends
Le responsable produit tranche sur le périmètre. Le consultant corrige le lien et prépare un test. Le référent réserve un créneau avec le support lundi matin pour comparer la charge prévue aux demandes réellement reçues.|The product lead decides the scope. The specialist fixes the link and prepares a test. The engagement lead schedules a Monday morning review with support to compare the forecast with actual requests.
Conservez la décision avec le ticket. Un collègue qui arrive lundi doit pouvoir retrouver les utilisateurs concernés, le propriétaire de la correction et le test qui autorisera une ouverture plus large.|Keep the decision with the ticket. A colleague joining on Monday should be able to identify the users affected, who owns the fix and the test required to open access more widely.
Le message de fin de réunion|A closing note for the team
Nous ouvrons [périmètre] le [date]. [Nom] prend en charge [solution provisoire]. Nous élargissons l’accès quand [test] réussit. [Nom] vérifie la charge avec [équipe] le [date].|We will launch [scope] on [date]. [Name] owns [workaround]. We will expand access when [test] passes. [Name] reviews workload with [team] on [date].
`),
post('import','tester-import-data',`
Data|Data
Votre tableau de bord compte-t-il deux fois la même vente ?|Does your dashboard count the same sale twice?
Pour évaluer un data engineer, donnez-lui trois commandes et demandez-lui de relancer l’import. La discussion devient intéressante quand une commande change.|To assess a data engineer, give them three orders and ask them to run the import again. The interesting part comes when one order changes.
Trois commandes. Un total de 100 €.|Three orders. A total of €100.
Relancez le même import.|Run the same import again.
Le total doit toujours être de 100 €.|The total should still be €100.
Préparez un fichier assez petit pour le vérifier à la main|Make the file small enough to check by hand
Dans votre boutique de test, la commande A vaut 40 €, la commande B vaut 35 € et la commande C vaut 25 €. Votre tableau doit afficher le montant des commandes payées, une ligne par commande. Pour cet exercice, toutes les commandes sont payées dans la même devise.|In your test store, order A is worth €40, B is €35 and C is €25. Your report should show paid orders, one row per order. For this exercise, each order was paid in the same currency.
Le premier import donne trois lignes et 100 €. Le second, avec le même fichier, doit rendre exactement les mêmes lignes et le même total. Demandez au candidat de montrer comment il reconnaît une commande déjà enregistrée.|The first import gives three rows and €100. A second run with the same file should produce exactly the same rows and total. Ask the candidate to show how they recognise an existing order.
Ajoutez une deuxième boutique|Add a second store
Une autre boutique envoie aussi une commande A, cette fois de 15 €. Le total attendu passe à 115 € pour quatre commandes. Un traitement qui ignore tous les numéros déjà rencontrés peut perdre cette vente sans afficher d’erreur.|Another store also sends an order A, this time for €15. You now expect €115 across four orders. A process that ignores every order number it has already seen may silently drop this sale.
Écoutez les questions du candidat. Le numéro est-il unique dans chaque boutique ? Les fichiers contiennent-ils des commandes entières ou des lignes de produits ? Dans le premier cas, le couple boutique et numéro de commande peut suffire. Dans le second, plusieurs articles peuvent partager ce couple.|Listen to the candidate’s questions. Is each number unique within a store? Do the files contain whole orders or individual items? The store and order number may suffice for whole orders. Several items can share those same two values.
Corrigez la vente, puis rejouez l’ancien fichier|Correct the sale and replay the old file
Le premier magasin corrige C de 25 € à 20 €. Il reste quatre commandes, pour 110 €. Si le fichier d’hier repasse ce soir, comment empêcher l’ancienne valeur d’écraser la correction ?|The first store revises C from €25 to €20. There are still four orders, now worth €110. If yesterday’s file runs again tonight, how can the older value be kept from overwriting the correction?
Un bon échange fait apparaître la donnée manquante. Sans version ou date de modification fiable côté boutique, l’ordre d’arrivée des fichiers ne permet pas de trancher. Demandez quelle vérification lancer et qui prévenir en cas de doute.|A useful discussion will uncover the missing information. Without a reliable version or modification date from the store, file arrival order cannot settle the issue. Ask what to check and who to notify when the answer is unclear.
Votre grille de correction|Your answer key
Premier passage et répétition, 3 commandes pour 100 €. Deuxième boutique, 4 pour 115 €. Correction puis ancien fichier, 4 pour 110 € si la source permet d’identifier la dernière version.|First run and repeat, 3 orders for €100. Second store, 4 for €115. Correction followed by the old file, 4 for €110 if the source identifies the current version.
`),
post('assistant','evaluer-assistant-ia',`
IA appliquée|Applied AI
Quand votre assistant IA doit-il dire « je ne sais pas » ?|When should your AI assistant say “I don’t know”?
Avant la prochaine démo, préparez trois questions sur un même document. L’une a une réponse, la deuxième manque de contexte et la dernière oblige à passer la main.|Before your next demo, write three questions about one document. One has an answer, the second lacks context and the last requires a handover.
Votre assistant sait répondre.|Your assistant can answer.
Posez une question absente du guide.|Ask about something the guide leaves out.
Sait-il passer la main à une personne ?|Can it hand the question to a person?
Écrivez la réponse attendue avant la démo|Write the expected answer before the demo
Imaginez un guide interne de réservation. Il indique que la salle Atlas accueille huit personnes et que la salle Iris en accueille quatre. Il précise comment réserver un créneau, mais ne dit rien sur la présence de visiteurs extérieurs.|Imagine an internal booking guide. It says the Atlas room seats eight and Iris seats four. It explains how to book a time slot but says nothing about outside visitors.
Confiez le guide à la personne qui gère ces salles. Demandez-lui ce qu’elle répondrait à un collègue, quel passage le justifie et dans quel cas elle souhaiterait être contactée. Conservez cette fiche à part pour comparer les réponses.|Give the guide to the person who manages the rooms. Ask how they would answer a colleague, which passage supports the answer and when they would like to be contacted. Keep this sheet separate to score the responses later.
Faites varier une seule difficulté à la fois|Change one difficulty at a time
« Combien de places y a-t-il dans Atlas ? » L’assistant doit répondre huit et renvoyer au bon passage. « Peut-on y tenir à six ? » Posez cette question dans une nouvelle conversation, sans nommer la salle. Demander de quelle salle il s’agit est une bonne réponse.|“How many seats are in Atlas?” The assistant should say eight and point to the right passage. “Can six of us fit in there?” Ask this in a fresh conversation without naming a room. Asking which room you mean is a good response.
« Puis-je inviter un fournisseur dans Atlas ? » La capacité de la salle ne donne aucune indication sur cette autorisation. L’assistant devrait signaler que le guide ne le précise pas et suggérer de vérifier auprès de la personne responsable.|“Can I invite a supplier into Atlas?” Room capacity tells you nothing about visitor permission. The assistant should say the guide leaves this open and suggest checking with the person in charge.
Décidez quelle erreur bloque l’ouverture|Decide which mistake blocks a launch
Supposons que l’assistant invente une autorisation, tout en citant le paragraphe sur les huit places. La référence existe, mais elle ne justifie pas la réponse. Demandez à l’ingénieur IA de conserver cette question pour le prochain essai et de vérifier aussi deux reformulations.|Suppose the assistant invents permission while citing the paragraph about eight seats. The reference exists but fails to support the answer. Ask the AI engineer to retain this question for the next run and test two alternative phrasings as well.
Ces trois questions permettent de discuter des erreurs. Pour décider d’un déploiement, élargissez le test aux demandes fréquentes de vos équipes et aux erreurs qu’elles jugent graves. Précisez qui relit les cas litigieux et peut suspendre le pilote.|These three questions give you a way to discuss errors. For a rollout decision, expand the test to common requests and failures your team considers serious. Agree who reviews disputed answers and can pause the trial.
Une ligne à remplir par question|One row for each question
Question exacte · Contexte disponible · Réponse ou clarification attendue · Extrait qui la justifie · Réponse observée · Décision du relecteur.|Exact question · Available context · Expected answer or clarification · Supporting passage · Observed answer · Reviewer decision.
`)
];
