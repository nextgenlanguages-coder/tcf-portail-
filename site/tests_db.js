/* =====================================================================
 * NextGen Languages — Base de données des tests TCF Canada
 * ---------------------------------------------------------------------
 * Fichier unique partagé par index.html (candidats) et correcteur.html
 * (enseignants). Pour ajouter un test sans risque d'erreur, utilisez
 * l'onglet « Gestion des Tests » de correcteur.html, puis remplacez ce
 * fichier sur Netlify par celui qu'il génère.
 *
 * Tests inclus : TCF_01, TCF_02, TCF_03, TCF_04
 *
 * Structure d'un test :
 *   testId, title, date
 *   co : 39 × { id, level (A1..C2), audioText, question, options{A,B,C,D}, correctAnswer }
 *   ce : 39 × { id, level, text, question, options{A,B,C,D}, correctAnswer }
 *   ee : 3  × { id, title, prompt, minWords, maxWords, documents? (tâche 3 : 2 docs) }
 *   eo : 3  × { id, title, prompt, prepTimeSec, speakTimeSec }
 * Répartition recommandée des niveaux (barème officiel /699) :
 *   1-4 A1 · 5-10 A2 · 11-19 B1 · 20-29 B2 · 30-35 C1 · 36-39 C2
 * ===================================================================== */
window.TCF_TESTS_DB = [
  {
    "testId": "TCF_01",
    "title": "TCF Canada 1",
    "date": "2026-12-19",
    "co": [
      {
        "id": 1,
        "level": "A1",
        "audioText": "Bonjour, je m'appelle Karim. J'ai vingt-cinq ans et j'habite à Montréal depuis deux ans. Je travaille dans une banque.",
        "question": "Où habite Karim ?",
        "options": {
          "A": "À Québec.",
          "B": "À Montréal.",
          "C": "À Toronto.",
          "D": "À Ottawa."
        },
        "correctAnswer": "B"
      },
      {
        "id": 2,
        "level": "A1",
        "audioText": "Le magasin est ouvert du lundi au samedi, de neuf heures à dix-neuf heures. Il est fermé le dimanche.",
        "question": "Quand le magasin est-il fermé ?",
        "options": {
          "A": "Le lundi.",
          "B": "Le samedi.",
          "C": "Le dimanche.",
          "D": "Le mercredi."
        },
        "correctAnswer": "C"
      },
      {
        "id": 3,
        "level": "A1",
        "audioText": "— Tu veux un café ? — Non merci, je préfère un thé au citron, s'il te plaît.",
        "question": "Que veut boire la personne ?",
        "options": {
          "A": "Un thé au citron.",
          "B": "Un café.",
          "C": "Un jus d'orange.",
          "D": "De l'eau."
        },
        "correctAnswer": "A"
      },
      {
        "id": 4,
        "level": "A1",
        "audioText": "Attention, s'il vous plaît. Le train à destination de Québec partira du quai numéro trois à quatorze heures quinze.",
        "question": "De quel quai part le train pour Québec ?",
        "options": {
          "A": "Du quai 1.",
          "B": "Du quai 2.",
          "C": "Du quai 4.",
          "D": "Du quai 3."
        },
        "correctAnswer": "D"
      },
      {
        "id": 5,
        "level": "A2",
        "audioText": "Allô, Sophie ? C'est Marc. Je suis désolé, je vais arriver en retard ce soir. Il y a beaucoup de circulation sur l'autoroute. Commence le repas sans moi, je serai là vers vingt heures trente.",
        "question": "Pourquoi Marc appelle-t-il Sophie ?",
        "options": {
          "A": "Pour annuler le dîner.",
          "B": "Pour la prévenir qu'il sera en retard.",
          "C": "Pour lui demander son adresse.",
          "D": "Pour l'inviter au restaurant."
        },
        "correctAnswer": "B"
      },
      {
        "id": 6,
        "level": "A2",
        "audioText": "Bienvenue à la bibliothèque municipale. Pour emprunter des livres, vous devez présenter une carte de membre. L'inscription est gratuite pour les résidents de la ville. Vous pouvez emprunter jusqu'à dix documents pour trois semaines.",
        "question": "Combien de temps peut-on garder les documents empruntés ?",
        "options": {
          "A": "Une semaine.",
          "B": "Deux semaines.",
          "C": "Trois semaines.",
          "D": "Un mois."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "audioText": "Pour ce week-end, la météo annonce du soleil samedi matin, mais de la pluie et du vent dès samedi après-midi. Dimanche, les températures vont baisser et il pourrait neiger dans le nord de la province.",
        "question": "Quel temps fera-t-il samedi après-midi ?",
        "options": {
          "A": "Du soleil.",
          "B": "De la neige.",
          "C": "De la chaleur.",
          "D": "De la pluie et du vent."
        },
        "correctAnswer": "D"
      },
      {
        "id": 8,
        "level": "A2",
        "audioText": "— Bonjour madame, je voudrais prendre rendez-vous avec le docteur Tremblay. — Oui, il est disponible jeudi à dix heures ou vendredi à quinze heures. — Vendredi, c'est parfait pour moi.",
        "question": "Quand aura lieu le rendez-vous ?",
        "options": {
          "A": "Jeudi à 10 h.",
          "B": "Jeudi à 15 h.",
          "C": "Vendredi à 10 h.",
          "D": "Vendredi à 15 h."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "audioText": "Chers clients, profitez de nos soldes d'hiver ! Tous les manteaux sont à moins quarante pour cent, et pour l'achat de deux paires de bottes, la troisième est offerte. Offre valable jusqu'à dimanche.",
        "question": "Quelle est la réduction sur les manteaux ?",
        "options": {
          "A": "40 %.",
          "B": "30 %.",
          "C": "20 %.",
          "D": "50 %."
        },
        "correctAnswer": "A"
      },
      {
        "id": 10,
        "level": "A2",
        "audioText": "Je travaille dans un restaurant le soir et le week-end. Ce n'est pas facile, mais j'aime beaucoup le contact avec les clients. Plus tard, j'aimerais ouvrir mon propre café.",
        "question": "Quel est le projet de cette personne ?",
        "options": {
          "A": "Changer de ville.",
          "B": "Ouvrir son propre café.",
          "C": "Reprendre ses études.",
          "D": "Travailler uniquement le jour."
        },
        "correctAnswer": "B"
      },
      {
        "id": 11,
        "level": "B1",
        "audioText": "Bonjour, ici le service des ressources humaines de la société Lumitech. Nous avons bien reçu votre candidature pour le poste d'assistant administratif. Nous aimerions vous rencontrer pour un entretien le mardi douze à dix heures. Merci de confirmer votre présence par courriel et d'apporter une copie de vos diplômes.",
        "question": "Que doit faire le candidat ?",
        "options": {
          "A": "Rappeler le service par téléphone.",
          "B": "Envoyer une lettre de motivation.",
          "C": "Se présenter lundi matin.",
          "D": "Confirmer par courriel et apporter ses diplômes."
        },
        "correctAnswer": "D"
      },
      {
        "id": 12,
        "level": "B1",
        "audioText": "Depuis que je fais du télétravail trois jours par semaine, je gagne presque deux heures par jour. Avant, je passais beaucoup de temps dans les transports. Par contre, mes collègues me manquent parfois, et il est difficile de séparer vie professionnelle et vie privée.",
        "question": "Quel inconvénient du télétravail la personne mentionne-t-elle ?",
        "options": {
          "A": "La difficulté à séparer vie professionnelle et vie privée.",
          "B": "Une perte de temps dans les transports.",
          "C": "Une baisse de salaire.",
          "D": "Des problèmes informatiques fréquents."
        },
        "correctAnswer": "A"
      },
      {
        "id": 13,
        "level": "B1",
        "audioText": "La mairie informe les habitants que la collecte des ordures ménagères aura lieu désormais le mardi au lieu du lundi. Le recyclage, lui, reste collecté le jeudi. Les bacs doivent être déposés sur le trottoir la veille après dix-neuf heures.",
        "question": "Qu'est-ce qui change ?",
        "options": {
          "A": "Le jour de collecte du recyclage.",
          "B": "Le jour de collecte des ordures ménagères.",
          "C": "L'heure de dépôt des bacs.",
          "D": "Le lieu de dépôt des bacs."
        },
        "correctAnswer": "B"
      },
      {
        "id": 14,
        "level": "B1",
        "audioText": "— Pourquoi avez-vous choisi d'immigrer au Canada ? — Pour moi, c'était surtout pour l'avenir de mes enfants. Ici, ils ont accès à une bonne éducation et à de nombreuses possibilités. Bien sûr, l'hiver a été un vrai choc la première année !",
        "question": "Quelle est la principale raison de son immigration ?",
        "options": {
          "A": "Le climat.",
          "B": "Un meilleur salaire.",
          "C": "L'avenir de ses enfants.",
          "D": "Rejoindre sa famille."
        },
        "correctAnswer": "C"
      },
      {
        "id": 15,
        "level": "B1",
        "audioText": "Notre association recherche des bénévoles pour la distribution alimentaire du samedi matin. Aucune expérience n'est nécessaire, mais il faut être disponible au moins deux samedis par mois. Une formation de deux heures est offerte aux nouveaux bénévoles.",
        "question": "Quelle condition faut-il remplir pour devenir bénévole ?",
        "options": {
          "A": "Avoir déjà de l'expérience.",
          "B": "Payer une formation.",
          "C": "Parler anglais couramment.",
          "D": "Être disponible au moins deux samedis par mois."
        },
        "correctAnswer": "D"
      },
      {
        "id": 16,
        "level": "B1",
        "audioText": "Le musée des beaux-arts propose une nouvelle exposition consacrée aux peintres québécois du vingtième siècle. L'entrée est gratuite le premier dimanche de chaque mois. Des visites guidées sont organisées tous les jours à quatorze heures, sur réservation.",
        "question": "Quand l'entrée au musée est-elle gratuite ?",
        "options": {
          "A": "Tous les dimanches.",
          "B": "Le premier dimanche de chaque mois.",
          "C": "Tous les jours à 14 h.",
          "D": "Le mercredi soir."
        },
        "correctAnswer": "B"
      },
      {
        "id": 17,
        "level": "B1",
        "audioText": "Bonjour, j'ai acheté un ordinateur portable chez vous il y a deux semaines et l'écran s'éteint tout seul. Je voudrais savoir si je peux l'échanger ou s'il faut l'envoyer en réparation. J'ai gardé la facture.",
        "question": "Que souhaite savoir la cliente ?",
        "options": {
          "A": "Si elle peut échanger l'appareil ou s'il faut le faire réparer.",
          "B": "Si elle peut obtenir une nouvelle facture.",
          "C": "Le prix d'un nouvel écran.",
          "D": "Les horaires d'ouverture du magasin."
        },
        "correctAnswer": "A"
      },
      {
        "id": 18,
        "level": "B1",
        "audioText": "Selon une étude récente, les Canadiens passent en moyenne plus de six heures par jour devant un écran. Les chercheurs recommandent de faire des pauses régulières et d'éviter les écrans une heure avant de dormir pour améliorer la qualité du sommeil.",
        "question": "Que recommandent les chercheurs ?",
        "options": {
          "A": "Ne plus utiliser internet le soir.",
          "B": "Dormir au moins dix heures.",
          "C": "Éviter les écrans une heure avant de dormir.",
          "D": "Travailler moins d'heures par jour."
        },
        "correctAnswer": "C"
      },
      {
        "id": 19,
        "level": "B1",
        "audioText": "— Tu as vu le nouveau film de science-fiction ? — Oui, les effets spéciaux sont impressionnants, mais j'ai trouvé l'histoire un peu trop longue et assez prévisible.",
        "question": "Quel est l'avis de la deuxième personne sur le film ?",
        "options": {
          "A": "Elle l'a adoré sans réserve.",
          "B": "Elle a un avis partagé.",
          "C": "Elle l'a trouvé ennuyeux du début à la fin.",
          "D": "Elle ne l'a pas encore vu."
        },
        "correctAnswer": "B"
      },
      {
        "id": 20,
        "level": "B2",
        "audioText": "Face à la pénurie de main-d'œuvre, de nombreuses entreprises de la région misent désormais sur la formation en interne. Plutôt que de chercher des candidats déjà qualifiés, elles recrutent des personnes motivées et les forment directement sur le terrain. Une stratégie qui, selon les employeurs, favorise aussi la fidélisation du personnel.",
        "question": "Selon les employeurs, quel est l'autre avantage de cette stratégie ?",
        "options": {
          "A": "Réduire les salaires.",
          "B": "Recruter plus vite à l'étranger.",
          "C": "Éviter toute formation.",
          "D": "Favoriser la fidélisation du personnel."
        },
        "correctAnswer": "D"
      },
      {
        "id": 21,
        "level": "B2",
        "audioText": "Le conseil municipal a adopté hier un projet controversé : la transformation d'une partie du stationnement du centre-ville en parc urbain. Si les associations environnementales saluent la décision, plusieurs commerçants craignent une baisse de fréquentation de leurs boutiques.",
        "question": "Pourquoi certains commerçants sont-ils inquiets ?",
        "options": {
          "A": "Ils craignent une baisse de fréquentation de leurs boutiques.",
          "B": "Ils craignent une hausse des loyers.",
          "C": "Ils redoutent des travaux bruyants.",
          "D": "Ils craignent l'arrivée de concurrents."
        },
        "correctAnswer": "A"
      },
      {
        "id": 22,
        "level": "B2",
        "audioText": "Contrairement à une idée reçue, apprendre une langue étrangère à l'âge adulte n'est pas forcément plus difficile que pendant l'enfance. Les adultes disposent de stratégies d'apprentissage plus élaborées et d'une meilleure capacité d'analyse, même si l'accent reste souvent plus difficile à acquérir.",
        "question": "Que soutient l'intervenant ?",
        "options": {
          "A": "Les enfants apprennent toujours mieux que les adultes.",
          "B": "Les adultes disposent d'atouts pour apprendre une langue.",
          "C": "L'accent est plus facile à acquérir à l'âge adulte.",
          "D": "Il est impossible d'apprendre une langue après trente ans."
        },
        "correctAnswer": "B"
      },
      {
        "id": 23,
        "level": "B2",
        "audioText": "Notre entreprise a décidé de tester la semaine de quatre jours pendant six mois. Les employés travailleront trente-deux heures sans réduction de salaire. À la fin de l'expérience, nous évaluerons la productivité et le bien-être des équipes avant de prendre une décision définitive.",
        "question": "Qu'est-ce qui sera évalué à la fin de l'expérience ?",
        "options": {
          "A": "Les ventes et les bénéfices.",
          "B": "Le nombre de démissions.",
          "C": "La productivité et le bien-être des équipes.",
          "D": "La satisfaction des clients."
        },
        "correctAnswer": "C"
      },
      {
        "id": 24,
        "level": "B2",
        "audioText": "Le recours croissant aux applications de livraison de repas modifie profondément le secteur de la restauration. Certains restaurateurs y voient une source de revenus supplémentaire ; d'autres dénoncent les commissions élevées prélevées par les plateformes, qui peuvent atteindre trente pour cent du prix de la commande.",
        "question": "Que reprochent certains restaurateurs aux plateformes ?",
        "options": {
          "A": "Leurs commissions élevées.",
          "B": "Les retards de livraison.",
          "C": "Le manque de clients.",
          "D": "La qualité des repas livrés."
        },
        "correctAnswer": "A"
      },
      {
        "id": 25,
        "level": "B2",
        "audioText": "En tant que nouvelle arrivante, ce qui m'a le plus aidée, ce n'est pas tant les cours de langue que le réseau que je me suis construit grâce au bénévolat. C'est là que j'ai découvert les codes implicites du milieu du travail québécois.",
        "question": "Qu'est-ce qui a le plus aidé cette nouvelle arrivante ?",
        "options": {
          "A": "Les cours de langue.",
          "B": "Le réseau construit grâce au bénévolat.",
          "C": "Son premier employeur.",
          "D": "Les ressources en ligne."
        },
        "correctAnswer": "B"
      },
      {
        "id": 26,
        "level": "B2",
        "audioText": "La ville lance un programme de vélos en libre-service. Les usagers pourront emprunter un vélo à l'une des cinquante stations, pour un abonnement annuel de quatre-vingt-dix dollars. Les trente premières minutes de chaque trajet sont incluses ; au-delà, des frais s'appliquent.",
        "question": "Que comprend l'abonnement annuel ?",
        "options": {
          "A": "Des trajets illimités sans limite de durée.",
          "B": "Un casque et un antivol.",
          "C": "L'entretien d'un vélo personnel.",
          "D": "Les trente premières minutes de chaque trajet."
        },
        "correctAnswer": "D"
      },
      {
        "id": 27,
        "level": "B2",
        "audioText": "Bien que les ventes de livres numériques aient progressé ces dernières années, le livre papier résiste étonnamment bien. Les lecteurs évoquent le plaisir de l'objet, mais aussi une meilleure concentration lors de la lecture sur papier.",
        "question": "Que révèle ce reportage ?",
        "options": {
          "A": "Le livre numérique a remplacé le livre papier.",
          "B": "Les lecteurs lisent de moins en moins.",
          "C": "Le livre papier reste très apprécié des lecteurs.",
          "D": "Le prix des livres baisse fortement."
        },
        "correctAnswer": "C"
      },
      {
        "id": 28,
        "level": "B2",
        "audioText": "— Franchement, je trouve que les réunions qui durent deux heures, c'est contre-productif. — Je ne suis pas tout à fait d'accord : le problème, ce n'est pas la durée, c'est qu'elles sont mal préparées. Avec un ordre du jour clair, on pourrait gagner beaucoup de temps.",
        "question": "Selon la deuxième personne, quel est le vrai problème des réunions ?",
        "options": {
          "A": "Leur durée excessive.",
          "B": "Leur manque de préparation.",
          "C": "Le nombre de participants.",
          "D": "Leur horaire."
        },
        "correctAnswer": "B"
      },
      {
        "id": 29,
        "level": "B2",
        "audioText": "L'agence de voyages vous informe que, suite à une grève du personnel au sol, votre vol du quinze mars est annulé. Vous pouvez soit être remboursé intégralement, soit être replacé sur un vol le lendemain sans frais supplémentaires. Merci de nous indiquer votre choix avant le dix mars.",
        "question": "Que propose l'agence aux voyageurs ?",
        "options": {
          "A": "Un remboursement ou un vol le lendemain sans frais.",
          "B": "Un bon d'achat pour un prochain voyage.",
          "C": "Une nuit d'hôtel gratuite.",
          "D": "Un vol le jour même."
        },
        "correctAnswer": "A"
      },
      {
        "id": 30,
        "level": "C1",
        "audioText": "Si l'intelligence artificielle promet des gains de productivité considérables, elle soulève aussi des questions éthiques que l'on aurait tort de reléguer au second plan. La question n'est plus de savoir si ces outils transformeront le travail, mais de déterminer qui en tirera profit et selon quelles règles.",
        "question": "Pour l'intervenant, quelle est désormais la question essentielle ?",
        "options": {
          "A": "Savoir si l'IA transformera le travail.",
          "B": "Savoir comment interdire l'IA.",
          "C": "Déterminer qui profitera de l'IA et selon quelles règles.",
          "D": "Calculer le coût de l'IA pour les entreprises."
        },
        "correctAnswer": "C"
      },
      {
        "id": 31,
        "level": "C1",
        "audioText": "L'urbaniste souligne que densifier les villes n'est pas synonyme de dégrader la qualité de vie, à condition d'accompagner cette densification d'espaces verts, de services de proximité et de transports collectifs efficaces. Sans ces garde-fous, on risque en revanche de reproduire les erreurs des grands ensembles des années soixante.",
        "question": "À quelle condition la densification n'est-elle pas un problème ?",
        "options": {
          "A": "Si l'on construit en périphérie.",
          "B": "Si l'on limite la population des villes.",
          "C": "Si l'on reproduit le modèle des grands ensembles.",
          "D": "Si elle s'accompagne d'espaces verts, de services et de transports collectifs."
        },
        "correctAnswer": "D"
      },
      {
        "id": 32,
        "level": "C1",
        "audioText": "Ce qui frappe dans ce roman, c'est moins l'intrigue, somme toute assez classique, que la manière dont l'auteure parvient à restituer l'ambivalence de l'exil : un déchirement entre la nostalgie du pays quitté et l'attachement progressif à la terre d'accueil.",
        "question": "Qu'est-ce que le critique apprécie surtout dans ce roman ?",
        "options": {
          "A": "L'originalité de l'intrigue.",
          "B": "La façon de rendre l'ambivalence de l'exil.",
          "C": "Son ton humoristique.",
          "D": "La description des paysages."
        },
        "correctAnswer": "B"
      },
      {
        "id": 33,
        "level": "C1",
        "audioText": "Les économistes s'accordent à dire que l'inflation a ralenti, mais ils divergent quant à la suite : certains anticipent une baisse des taux d'intérêt dès le printemps, tandis que d'autres jugent prématuré tout assouplissement, compte tenu de la vigueur persistante du marché de l'emploi.",
        "question": "Sur quel point les économistes sont-ils en désaccord ?",
        "options": {
          "A": "Le moment d'une éventuelle baisse des taux d'intérêt.",
          "B": "Le ralentissement de l'inflation.",
          "C": "Le niveau actuel du chômage.",
          "D": "La valeur du dollar canadien."
        },
        "correctAnswer": "A"
      },
      {
        "id": 34,
        "level": "C1",
        "audioText": "Le bilinguisme précoce ne retarde pas, contrairement à certaines craintes parentales, l'acquisition du langage. Les études montrent tout au plus un vocabulaire légèrement réduit dans chaque langue prise isolément, compensé par un vocabulaire total équivalent, voire supérieur, à celui des enfants monolingues.",
        "question": "Que montrent les études citées ?",
        "options": {
          "A": "Le bilinguisme précoce retarde l'acquisition du langage.",
          "B": "Les enfants bilingues ont un vocabulaire plus riche dans chaque langue.",
          "C": "Le vocabulaire total des enfants bilingues est équivalent ou supérieur.",
          "D": "Les parents doivent choisir une seule langue."
        },
        "correctAnswer": "C"
      },
      {
        "id": 35,
        "level": "C1",
        "audioText": "On reproche souvent aux jeunes de se désintéresser de la politique. Pourtant, s'ils votent moins, ils s'engagent davantage sous d'autres formes : pétitions en ligne, mouvements associatifs, consommation responsable. C'est moins la politique qu'ils rejettent que ses formes traditionnelles.",
        "question": "Quelle est la thèse de l'intervenant ?",
        "options": {
          "A": "Les jeunes refusent toute forme d'engagement.",
          "B": "Les jeunes votent davantage qu'autrefois.",
          "C": "Les jeunes ne s'intéressent qu'à l'économie.",
          "D": "Les jeunes rejettent surtout les formes traditionnelles de la politique."
        },
        "correctAnswer": "D"
      },
      {
        "id": 36,
        "level": "C2",
        "audioText": "Il serait réducteur d'imputer la crise du logement à la seule spéculation immobilière. Celle-ci n'en est que le symptôme le plus visible ; en amont, c'est tout un enchevêtrement de politiques d'aménagement à courte vue, de lenteurs réglementaires et de mutations démographiques mal anticipées qui se trouve en cause.",
        "question": "Quelle analyse l'intervenant propose-t-il ?",
        "options": {
          "A": "La crise résulte d'un ensemble de causes dont la spéculation n'est que le symptôme visible.",
          "B": "La spéculation est la seule cause de la crise.",
          "C": "Les évolutions démographiques n'y jouent aucun rôle.",
          "D": "Les règles d'urbanisme sont trop souples."
        },
        "correctAnswer": "A"
      },
      {
        "id": 37,
        "level": "C2",
        "audioText": "D'aucuns verront dans cette réforme une avancée ; pour ma part, j'y vois surtout un trompe-l'œil : derrière l'affichage d'une simplification administrative se dissimule un transfert de charges vers les collectivités locales, qui n'en ont manifestement pas les moyens.",
        "question": "Quelle est l'attitude du locuteur à l'égard de la réforme ?",
        "options": {
          "A": "Enthousiaste.",
          "B": "Neutre.",
          "C": "Sceptique : il y voit une illusion qui cache un transfert de charges.",
          "D": "Indifférente."
        },
        "correctAnswer": "C"
      },
      {
        "id": 38,
        "level": "C2",
        "audioText": "La traduction n'est jamais un simple transfert de sens d'une langue à l'autre. Traduire, c'est arbitrer en permanence entre fidélité et lisibilité, sachant que toute fidélité absolue au texte source se paie d'une trahison de son effet sur le lecteur.",
        "question": "Quelle idée le locuteur défend-il ?",
        "options": {
          "A": "Une traduction parfaitement fidèle est toujours possible.",
          "B": "La lisibilité est secondaire en traduction.",
          "C": "Traduire consiste à transférer le sens mot à mot.",
          "D": "Traduire suppose un arbitrage constant entre fidélité et lisibilité."
        },
        "correctAnswer": "D"
      },
      {
        "id": 39,
        "level": "C2",
        "audioText": "Que la mondialisation ait favorisé une certaine uniformisation culturelle, nul ne le conteste. Mais on aurait tort d'y voir un processus à sens unique : les cultures locales, loin de se dissoudre, se réapproprient les influences extérieures et les réinventent, donnant naissance à des formes hybrides inédites.",
        "question": "Quelle est la thèse défendue ?",
        "options": {
          "A": "La mondialisation détruit les cultures locales.",
          "B": "Les cultures locales réinventent les influences extérieures et créent des formes hybrides.",
          "C": "L'uniformisation culturelle n'existe pas.",
          "D": "Les cultures locales rejettent toute influence extérieure."
        },
        "correctAnswer": "B"
      }
    ],
    "ce": [
      {
        "id": 1,
        "level": "A1",
        "text": "Sophie, je suis au supermarché. Je rentre à 18 h. Il y a une pizza dans le frigo. Bisous, Maman.",
        "question": "À quelle heure la maman rentre-t-elle ?",
        "options": {
          "A": "À 16 h.",
          "B": "À 17 h.",
          "C": "À 18 h.",
          "D": "À 19 h."
        },
        "correctAnswer": "C"
      },
      {
        "id": 2,
        "level": "A1",
        "text": "PISCINE MUNICIPALE — Ouverte tous les jours de 7 h à 21 h. Bonnet de bain obligatoire.",
        "question": "Qu'est-ce qui est obligatoire à la piscine ?",
        "options": {
          "A": "Une serviette.",
          "B": "Un bonnet de bain.",
          "C": "Une carte de membre.",
          "D": "Des lunettes de natation."
        },
        "correctAnswer": "B"
      },
      {
        "id": 3,
        "level": "A1",
        "text": "Appartement à louer : 2 chambres, cuisine équipée, proche du métro. 1 200 $ par mois. Tél. : 514 555 0198.",
        "question": "Quel est le prix du loyer ?",
        "options": {
          "A": "1 200 $ par mois.",
          "B": "1 000 $ par mois.",
          "C": "2 100 $ par mois.",
          "D": "120 $ par semaine."
        },
        "correctAnswer": "A"
      },
      {
        "id": 4,
        "level": "A1",
        "text": "Cours de yoga pour débutants le mercredi à 18 h 30, salle 4. Apportez votre tapis !",
        "question": "Que faut-il apporter au cours ?",
        "options": {
          "A": "Une bouteille d'eau.",
          "B": "Une serviette.",
          "C": "Des chaussures de sport.",
          "D": "Un tapis."
        },
        "correctAnswer": "D"
      },
      {
        "id": 5,
        "level": "A2",
        "text": "Salut Léa,\nMerci pour ton invitation ! Malheureusement, je ne peux pas venir samedi soir parce que je travaille. Est-ce qu'on peut se voir dimanche pour un brunch ? Je connais un petit café sympa près du parc.\nBises,\nNadia",
        "question": "Que propose Nadia ?",
        "options": {
          "A": "Venir samedi soir.",
          "B": "Prendre un brunch dimanche.",
          "C": "Aller au cinéma.",
          "D": "Travailler ensemble samedi."
        },
        "correctAnswer": "B"
      },
      {
        "id": 6,
        "level": "A2",
        "text": "AVIS AUX LOCATAIRES\nL'eau chaude sera coupée le jeudi 8 février de 9 h à 13 h en raison de travaux de réparation. Merci de votre compréhension.\nLa gestion",
        "question": "Pourquoi l'eau chaude sera-t-elle coupée ?",
        "options": {
          "A": "Parce que la facture n'a pas été payée.",
          "B": "Pour économiser de l'énergie.",
          "C": "En raison de travaux de réparation.",
          "D": "Pour nettoyer les canalisations."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "text": "Crêpes maison : pour préparer la pâte, mélangez la farine et le sucre, ajoutez les œufs un par un, puis le lait. Laissez reposer une heure au réfrigérateur avant de faire cuire les crêpes.",
        "question": "Que faut-il faire avant de cuire les crêpes ?",
        "options": {
          "A": "Laisser reposer la pâte une heure au réfrigérateur.",
          "B": "Ajouter du beurre fondu.",
          "C": "Faire chauffer le lait.",
          "D": "Séparer les blancs des jaunes."
        },
        "correctAnswer": "A"
      },
      {
        "id": 8,
        "level": "A2",
        "text": "Boulangerie Le Pain Doré cherche vendeur/vendeuse à temps partiel, le week-end. Expérience en vente appréciée mais non obligatoire. Envoyez votre CV à emploi@boulangerie-dore.ca",
        "question": "Quel type de poste est proposé ?",
        "options": {
          "A": "Un poste à temps plein.",
          "B": "Un poste de nuit.",
          "C": "Un poste réservé aux personnes expérimentées.",
          "D": "Un poste à temps partiel le week-end."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "text": "Le Festival d'été de la ville aura lieu du 5 au 14 juillet. Les concerts du soir sont payants, mais toutes les animations de l'après-midi sont gratuites et ouvertes aux familles.",
        "question": "Qu'est-ce qui est gratuit pendant le festival ?",
        "options": {
          "A": "Les concerts du soir.",
          "B": "Les animations de l'après-midi.",
          "C": "Le stationnement.",
          "D": "Toutes les activités du festival."
        },
        "correctAnswer": "B"
      },
      {
        "id": 10,
        "level": "A2",
        "text": "Le bus 24 ne passe plus par la rue Principale à cause des travaux. Prends le 18 jusqu'à la gare, je t'attends là-bas. Julien",
        "question": "Pourquoi faut-il changer de bus ?",
        "options": {
          "A": "À cause de travaux rue Principale.",
          "B": "Parce que le bus 24 est en grève.",
          "C": "Parce que la gare est fermée.",
          "D": "Parce que le bus 18 est gratuit."
        },
        "correctAnswer": "A"
      },
      {
        "id": 11,
        "level": "B1",
        "text": "Chers parents,\nLa sortie scolaire au Jardin botanique prévue le vendredi 17 mai est reportée au mardi 21 mai en raison des prévisions météorologiques. Le départ se fera toujours à 8 h 30 devant l'école. Les élèves doivent apporter un repas froid et une bouteille d'eau. L'autorisation parentale doit être remise au plus tard le lundi 20 mai.\nLa direction",
        "question": "Qu'est-ce qui change pour la sortie scolaire ?",
        "options": {
          "A": "Le lieu.",
          "B": "La date.",
          "C": "L'heure de départ.",
          "D": "Le repas à apporter."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "text": "Quand je suis arrivé à Québec il y a trois ans, je ne connaissais personne. J'ai décidé de m'inscrire dans un club de course à pied. Au début, c'était surtout pour garder la forme, mais très vite, j'y ai trouvé des amis et même mon emploi actuel, grâce à un membre du club qui travaillait dans une entreprise d'ingénierie.",
        "question": "Qu'est-ce que le club lui a apporté de plus inattendu ?",
        "options": {
          "A": "Une meilleure condition physique.",
          "B": "Un logement.",
          "C": "Son emploi actuel.",
          "D": "Des cours de français."
        },
        "correctAnswer": "C"
      },
      {
        "id": 13,
        "level": "B1",
        "text": "Règlement de la résidence : les visiteurs sont autorisés jusqu'à 22 h. Les animaux de compagnie ne sont pas acceptés, à l'exception des chiens d'assistance. Il est interdit de fumer dans les chambres et sur les balcons.",
        "question": "Quels animaux sont acceptés dans la résidence ?",
        "options": {
          "A": "Les chiens d'assistance.",
          "B": "Les chats.",
          "C": "Les petits animaux en cage.",
          "D": "Aucun animal, sans exception."
        },
        "correctAnswer": "A"
      },
      {
        "id": 14,
        "level": "B1",
        "text": "De plus en plus de Montréalais choisissent de cultiver leurs propres légumes. Les jardins communautaires affichent complet et les listes d'attente peuvent atteindre deux ans. Pour répondre à la demande, la ville prévoit d'aménager cinq nouveaux jardins d'ici l'an prochain.",
        "question": "Que prévoit la ville ?",
        "options": {
          "A": "Fermer certains jardins.",
          "B": "Augmenter le prix des parcelles.",
          "C": "Vendre des légumes locaux.",
          "D": "Aménager cinq nouveaux jardins."
        },
        "correctAnswer": "D"
      },
      {
        "id": 15,
        "level": "B1",
        "text": "Objet : Réclamation – commande n° 45821\nMadame, Monsieur,\nJ'ai reçu hier ma commande, mais la chaise de bureau livrée est noire alors que j'avais commandé le modèle gris. De plus, une des roulettes est cassée. Je vous demande donc de procéder à l'échange du produit dans les plus brefs délais.\nCordialement,\nA. Benali",
        "question": "Que demande le client ?",
        "options": {
          "A": "Un remboursement.",
          "B": "L'échange du produit.",
          "C": "Une réduction sur sa prochaine commande.",
          "D": "Une chaise d'une autre marque."
        },
        "correctAnswer": "B"
      },
      {
        "id": 16,
        "level": "B1",
        "text": "Le covoiturage est une solution économique et écologique. En partageant votre véhicule, vous divisez les frais d'essence et de stationnement, tout en réduisant les émissions de gaz à effet de serre. Notre plateforme met en relation conducteurs et passagers effectuant des trajets similaires.",
        "question": "Quel est le rôle de la plateforme ?",
        "options": {
          "A": "Louer des voitures.",
          "B": "Vendre de l'essence moins chère.",
          "C": "Mettre en relation conducteurs et passagers.",
          "D": "Réparer les véhicules."
        },
        "correctAnswer": "C"
      },
      {
        "id": 17,
        "level": "B1",
        "text": "Formation en ligne : Gestion du temps. Durée : 6 semaines, à raison de 2 heures par semaine. Les participants qui complètent tous les modules et réussissent l'évaluation finale recevront une attestation.",
        "question": "Comment obtenir l'attestation ?",
        "options": {
          "A": "Compléter tous les modules et réussir l'évaluation finale.",
          "B": "Payer des frais supplémentaires.",
          "C": "Assister à une séance en présentiel.",
          "D": "Suivre au moins trois semaines."
        },
        "correctAnswer": "A"
      },
      {
        "id": 18,
        "level": "B1",
        "text": "Bonjour à tous,\nComme vous le savez, Martine prend sa retraite à la fin du mois après 25 ans dans l'entreprise. Nous organisons une petite fête surprise le vendredi 28 à 16 h dans la salle de réunion. Merci de ne rien lui dire ! Une collecte est organisée pour lui offrir un cadeau ; vous pouvez déposer votre participation auprès de Paul.",
        "question": "Que demande ce message aux collègues ?",
        "options": {
          "A": "Préparer un discours pour Martine.",
          "B": "Organiser la fête eux-mêmes.",
          "C": "Prévenir Martine de la fête.",
          "D": "Garder le secret et participer à la collecte."
        },
        "correctAnswer": "D"
      },
      {
        "id": 19,
        "level": "B1",
        "text": "Selon un sondage, 68 % des étudiants occupent un emploi pendant leurs études. Si la plupart affirment que ce travail leur permet d'acquérir de l'expérience, près de la moitié reconnaissent qu'il nuit à leurs résultats scolaires.",
        "question": "Quel inconvénient le sondage révèle-t-il ?",
        "options": {
          "A": "Les étudiants manquent d'expérience.",
          "B": "Le travail nuit aux résultats scolaires de près de la moitié d'entre eux.",
          "C": "Les emplois étudiants sont mal payés.",
          "D": "Les étudiants travaillent trop la nuit."
        },
        "correctAnswer": "B"
      },
      {
        "id": 20,
        "level": "B2",
        "text": "Le phénomène des « démissions silencieuses » — ces employés qui se contentent d'effectuer le strict minimum demandé, sans plus s'investir — interroge les gestionnaires. Plutôt qu'un manque de motivation, plusieurs spécialistes y voient une réaction à des charges de travail jugées excessives et à un manque de reconnaissance.",
        "question": "Selon les spécialistes, comment s'explique ce phénomène ?",
        "options": {
          "A": "Par la paresse des jeunes employés.",
          "B": "Par des salaires trop élevés.",
          "C": "Par le développement du télétravail.",
          "D": "Par des charges de travail excessives et un manque de reconnaissance."
        },
        "correctAnswer": "D"
      },
      {
        "id": 21,
        "level": "B2",
        "text": "Longtemps considérée comme un loisir marginal, la lecture de bandes dessinées s'est imposée comme une pratique culturelle à part entière. Les bibliothèques leur consacrent désormais des sections entières, et les universités n'hésitent plus à en faire des objets d'étude.",
        "question": "Quelle est l'idée principale du texte ?",
        "options": {
          "A": "La bande dessinée perd des lecteurs.",
          "B": "La BD est désormais reconnue comme une pratique culturelle légitime.",
          "C": "La BD reste réservée aux enfants.",
          "D": "Les universités se méfient de la BD."
        },
        "correctAnswer": "B"
      },
      {
        "id": 22,
        "level": "B2",
        "text": "Si la voiture électrique réduit les émissions lors de son utilisation, son bilan environnemental global dépend largement de la manière dont l'électricité est produite et de la fabrication des batteries. Au Québec, où l'électricité provient majoritairement de l'hydroélectricité, l'avantage est donc particulièrement marqué.",
        "question": "Pourquoi l'avantage de la voiture électrique est-il marqué au Québec ?",
        "options": {
          "A": "Parce que l'électricité y est majoritairement d'origine hydroélectrique.",
          "B": "Parce que les batteries y sont fabriquées.",
          "C": "Parce que les voitures y sont moins chères.",
          "D": "Parce qu'il y a moins de routes."
        },
        "correctAnswer": "A"
      },
      {
        "id": 23,
        "level": "B2",
        "text": "Le télétravail a redessiné la carte résidentielle : de nombreux ménages ont quitté les grands centres pour s'installer en région, attirés par des logements plus spacieux et moins chers. Ce mouvement, toutefois, a fait grimper les prix dans plusieurs petites villes, au détriment des résidents locaux.",
        "question": "Quelle conséquence négative le texte évoque-t-il ?",
        "options": {
          "A": "Le dépeuplement des grandes villes.",
          "B": "La baisse des salaires en région.",
          "C": "La hausse des prix immobiliers dans de petites villes, au détriment des résidents.",
          "D": "La fermeture des commerces de proximité."
        },
        "correctAnswer": "C"
      },
      {
        "id": 24,
        "level": "B2",
        "text": "Nous, parents d'élèves de l'école Saint-Jean, demandons que la cour de récréation soit réaménagée. Actuellement entièrement bitumée, elle devient une véritable fournaise en juin. L'ajout d'arbres et de zones végétalisées offrirait de l'ombre aux enfants et favoriserait des jeux plus variés.",
        "question": "Quel est l'objectif de cette lettre ?",
        "options": {
          "A": "Agrandir l'école.",
          "B": "Végétaliser la cour de récréation.",
          "C": "Supprimer la récréation en juin.",
          "D": "Construire un gymnase."
        },
        "correctAnswer": "B"
      },
      {
        "id": 25,
        "level": "B2",
        "text": "Les experts en cybersécurité recommandent d'utiliser un gestionnaire de mots de passe plutôt que de réutiliser le même mot de passe sur plusieurs sites. En effet, si un seul de ces sites est piraté, tous les comptes associés deviennent vulnérables.",
        "question": "Pourquoi est-il déconseillé de réutiliser le même mot de passe ?",
        "options": {
          "A": "Parce que c'est difficile à retenir.",
          "B": "Parce que c'est interdit par la loi.",
          "C": "Parce que les sites le refusent.",
          "D": "Parce que le piratage d'un seul site rend tous les comptes vulnérables."
        },
        "correctAnswer": "D"
      },
      {
        "id": 26,
        "level": "B2",
        "text": "Le gaspillage alimentaire représente près d'un tiers de la nourriture produite dans le monde. Au Canada, une part importante de ce gaspillage a lieu à la maison : aliments oubliés au fond du réfrigérateur, mauvaise interprétation des dates de péremption, portions trop généreuses.",
        "question": "Que dit le texte au sujet du gaspillage au Canada ?",
        "options": {
          "A": "Il a surtout lieu dans les usines.",
          "B": "Il a disparu.",
          "C": "Une part importante a lieu à la maison.",
          "D": "Il concerne seulement les restaurants."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "text": "Contrairement aux idées reçues, le sommeil des adolescents n'est pas qu'une question de discipline. Leur horloge biologique se décale naturellement à la puberté, ce qui les pousse à s'endormir et à se réveiller plus tard. Certains chercheurs plaident ainsi pour un début des cours plus tardif au secondaire.",
        "question": "Que proposent certains chercheurs ?",
        "options": {
          "A": "Commencer les cours plus tard au secondaire.",
          "B": "Interdire les téléphones le soir.",
          "C": "Imposer une heure de coucher.",
          "D": "Raccourcir les vacances."
        },
        "correctAnswer": "A"
      },
      {
        "id": 28,
        "level": "B2",
        "text": "Le marché de l'occasion connaît un essor sans précédent. Vêtements, meubles, appareils électroniques : les consommateurs sont de plus en plus nombreux à privilégier la seconde main, autant par souci d'économie que par conscience écologique.",
        "question": "Quelles sont les motivations des consommateurs ?",
        "options": {
          "A": "La mode et la nouveauté.",
          "B": "L'économie et la conscience écologique.",
          "C": "La qualité supérieure des produits.",
          "D": "L'absence de produits neufs."
        },
        "correctAnswer": "B"
      },
      {
        "id": 29,
        "level": "B2",
        "text": "Les musées multiplient les initiatives pour attirer un public plus jeune : visites nocturnes, applications de réalité augmentée, ateliers participatifs. L'objectif est de rompre avec l'image d'institutions figées et intimidantes.",
        "question": "Quel est l'objectif de ces initiatives ?",
        "options": {
          "A": "Augmenter le prix des billets.",
          "B": "Réduire les horaires d'ouverture.",
          "C": "Remplacer les guides par des applications.",
          "D": "Rompre avec leur image d'institutions figées."
        },
        "correctAnswer": "D"
      },
      {
        "id": 30,
        "level": "C1",
        "text": "La gentrification est souvent décrite comme un processus de revitalisation urbaine : rénovation du bâti, arrivée de commerces, baisse de la criminalité. Encore faut-il se demander pour qui ce quartier est revitalisé. Car l'envolée des loyers qui l'accompagne finit fréquemment par chasser les populations mêmes qui faisaient la vie du quartier.",
        "question": "Quelle est la position de l'auteur ?",
        "options": {
          "A": "Il est entièrement favorable à la gentrification.",
          "B": "Il s'oppose à toute rénovation urbaine.",
          "C": "Il souligne que la revitalisation peut exclure les habitants d'origine.",
          "D": "Il juge que la criminalité augmente."
        },
        "correctAnswer": "C"
      },
      {
        "id": 31,
        "level": "C1",
        "text": "L'essor des plateformes de diffusion en continu a paradoxalement rendu la découverte musicale plus difficile. Face à un catalogue quasi infini, les auditeurs s'en remettent aux recommandations algorithmiques, lesquelles tendent à leur proposer des titres semblables à ceux qu'ils écoutent déjà. L'abondance produit ainsi, contre toute attente, une forme d'enfermement.",
        "question": "Quel paradoxe l'auteur met-il en évidence ?",
        "options": {
          "A": "L'abondance de choix finit par enfermer l'auditeur.",
          "B": "La musique en ligne coûte trop cher.",
          "C": "Les algorithmes recommandent des titres très variés.",
          "D": "Les auditeurs refusent les recommandations."
        },
        "correctAnswer": "A"
      },
      {
        "id": 32,
        "level": "C1",
        "text": "Il serait illusoire de croire que l'accumulation de diplômes suffit à garantir l'employabilité. Les recruteurs accordent une importance croissante aux compétences dites transversales — capacité d'adaptation, communication, travail en équipe — que les cursus universitaires peinent encore à valoriser.",
        "question": "Que dit l'auteur au sujet des universités ?",
        "options": {
          "A": "Elles valorisent déjà très bien les compétences transversales.",
          "B": "Elles délivrent trop de diplômes.",
          "C": "Elles devraient supprimer les diplômes.",
          "D": "Elles peinent encore à valoriser les compétences transversales."
        },
        "correctAnswer": "D"
      },
      {
        "id": 33,
        "level": "C1",
        "text": "Si la réduction de la semaine de travail séduit nombre de salariés, ses détracteurs objectent qu'elle risque d'intensifier le travail : comprimer en quatre jours ce qui se faisait en cinq pourrait accroître le stress plutôt que le réduire. L'enjeu réside donc moins dans le nombre de jours que dans la réorganisation effective des tâches.",
        "question": "Selon l'auteur, où se situe l'enjeu essentiel ?",
        "options": {
          "A": "Dans le nombre de jours travaillés.",
          "B": "Dans la réorganisation effective des tâches.",
          "C": "Dans le niveau de rémunération.",
          "D": "Dans la durée des pauses."
        },
        "correctAnswer": "B"
      },
      {
        "id": 34,
        "level": "C1",
        "text": "Les langues autochtones du Canada sont pour la plupart menacées. Leur revitalisation ne relève pas d'un simple exercice patrimonial : elle engage la transmission de savoirs, de visions du monde et de rapports au territoire que nulle traduction ne saurait restituer pleinement.",
        "question": "Pourquoi la revitalisation de ces langues est-elle importante selon le texte ?",
        "options": {
          "A": "Elles transmettent des savoirs et des visions du monde que la traduction ne peut restituer pleinement.",
          "B": "Leur intérêt est uniquement patrimonial.",
          "C": "Elles facilitent le tourisme.",
          "D": "Elles remplaceront le français et l'anglais."
        },
        "correctAnswer": "A"
      },
      {
        "id": 35,
        "level": "C1",
        "text": "On aurait tort de réduire le bénévolat à un don unilatéral. Les recherches montrent que les bénévoles en retirent eux-mêmes des bénéfices tangibles : sentiment d'utilité, élargissement du réseau social, développement de compétences valorisables sur le marché du travail.",
        "question": "Quelle idée le texte défend-il ?",
        "options": {
          "A": "Le bénévolat est un don purement unilatéral.",
          "B": "Les bénévoles sont mieux rémunérés.",
          "C": "Le bénévolat apporte aussi des bénéfices aux bénévoles eux-mêmes.",
          "D": "Le bénévolat nuit à la carrière."
        },
        "correctAnswer": "C"
      },
      {
        "id": 36,
        "level": "C2",
        "text": "La notion même de « génération numérique » mérite d'être interrogée. Postuler que les jeunes, du seul fait d'être nés avec internet, en maîtriseraient spontanément les usages, c'est confondre familiarité et compétence. Nombre d'entre eux manipulent aisément les réseaux sociaux tout en peinant à évaluer la fiabilité d'une source.",
        "question": "Qu'est-ce que l'auteur conteste ?",
        "options": {
          "A": "Le fait que les jeunes utilisent internet.",
          "B": "L'utilité des réseaux sociaux.",
          "C": "L'existence d'une fracture numérique.",
          "D": "L'idée que la familiarité avec le numérique équivaut à une compétence."
        },
        "correctAnswer": "D"
      },
      {
        "id": 37,
        "level": "C2",
        "text": "Que l'œuvre d'art soit devenue un placement financier n'est guère nouveau ; ce qui l'est davantage, c'est l'ampleur d'un phénomène où la valeur marchande semble s'être affranchie de toute considération esthétique, au point que la cote d'un artiste paraît parfois précéder, plutôt que refléter, la reconnaissance de son travail.",
        "question": "Qu'est-ce qui est nouveau selon l'auteur ?",
        "options": {
          "A": "L'ampleur d'une valeur marchande déconnectée de toute considération esthétique.",
          "B": "Le fait que l'art soit un placement financier.",
          "C": "La baisse des prix sur le marché de l'art.",
          "D": "L'apparition de nouveaux artistes."
        },
        "correctAnswer": "A"
      },
      {
        "id": 38,
        "level": "C2",
        "text": "L'injonction à la résilience, omniprésente dans les discours publics, n'est pas sans ambiguïté. En valorisant la capacité des individus à surmonter l'adversité, elle tend insidieusement à déplacer vers eux la responsabilité de difficultés dont les causes sont pourtant collectives.",
        "question": "Quelle critique l'auteur formule-t-il ?",
        "options": {
          "A": "La résilience est un concept scientifique dépassé.",
          "B": "Les individus manquent de résilience.",
          "C": "Ce discours fait porter aux individus des difficultés aux causes collectives.",
          "D": "Les pouvoirs publics ignorent la résilience."
        },
        "correctAnswer": "C"
      },
      {
        "id": 39,
        "level": "C2",
        "text": "À rebours d'une vision linéaire du progrès, l'historien rappelle que certaines innovations techniques, loin de s'imposer d'emblée, ont connu de longues phases d'oubli avant d'être redécouvertes, et que leur adoption a moins tenu à leur supériorité intrinsèque qu'à un faisceau de circonstances sociales et économiques favorables.",
        "question": "Quelle thèse l'historien défend-il ?",
        "options": {
          "A": "Les innovations s'imposent grâce à leur supériorité technique.",
          "B": "L'adoption d'une innovation dépend surtout de circonstances sociales et économiques.",
          "C": "Les innovations oubliées ne sont jamais redécouvertes.",
          "D": "Le progrès technique est toujours linéaire."
        },
        "correctAnswer": "B"
      }
    ],
    "ee": [
      {
        "id": 1,
        "title": "Tâche 1 — Message",
        "prompt": "Vous venez de vous installer dans une nouvelle ville. Écrivez un message à un(e) ami(e) pour lui décrire votre nouveau logement et votre quartier, puis invitez-le/la à venir vous rendre visite.",
        "minWords": 60,
        "maxWords": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Article",
        "prompt": "Vous avez participé à une activité de bénévolat dans votre quartier. Rédigez un article pour le blog de votre association : racontez cette expérience, expliquez ce qu'elle vous a apporté et encouragez d'autres personnes à s'engager.",
        "minWords": 120,
        "maxWords": 150
      },
      {
        "id": 3,
        "title": "Tâche 3 — Comparaison de deux documents",
        "prompt": "Le télétravail : progrès ou isolement ? Lisez les deux documents ci-dessous. Partie 1 (40 à 60 mots) : présentez de manière synthétique les deux points de vue. Partie 2 (80 à 120 mots) : donnez votre opinion argumentée sur la question.",
        "minWords": 120,
        "maxWords": 180,
        "documents": [
          {
            "title": "Document 1 — « Le télétravail, une liberté retrouvée »",
            "text": "Pour de nombreux salariés, le télétravail a représenté une véritable révolution. Fini les longs trajets quotidiens : le temps gagné est consacré à la famille, au sport ou au repos. Les entreprises constatent aussi que les employés, plus autonomes, sont souvent plus productifs et moins stressés."
          },
          {
            "title": "Document 2 — « Seuls devant l'écran »",
            "text": "Derrière l'image idyllique du travail à la maison se cache une réalité moins reluisante. Beaucoup de télétravailleurs se sentent isolés et peinent à déconnecter. Les échanges informels entre collègues, essentiels à la créativité et à l'intégration des nouveaux employés, disparaissent peu à peu."
          }
        ]
      }
    ],
    "eo": [
      {
        "id": 1,
        "title": "Tâche 1 — Entretien dirigé",
        "prompt": "Présentez-vous : parlez de votre parcours, de votre famille, de vos centres d'intérêt et de vos projets au Canada. (Sans préparation — 2 minutes)",
        "prepTimeSec": 0,
        "speakTimeSec": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Exercice en interaction",
        "prompt": "Vous souhaitez vous inscrire dans un club de sport près de chez vous. Vous appelez le club pour obtenir des informations (horaires, tarifs, activités proposées, conditions d'inscription). Posez vos questions à l'examinateur. (2 minutes de préparation — 3 min 30 d'interaction)",
        "prepTimeSec": 120,
        "speakTimeSec": 210
      },
      {
        "id": 3,
        "title": "Tâche 3 — Expression d'un point de vue",
        "prompt": "« Les réseaux sociaux rapprochent les gens plus qu'ils ne les isolent. » Qu'en pensez-vous ? Donnez votre opinion en l'appuyant sur des arguments et des exemples précis. (Sans préparation — 4 min 30)",
        "prepTimeSec": 0,
        "speakTimeSec": 270
      }
    ]
  },
  {
    "testId": "TCF_02",
    "title": "TCF Canada 2",
    "date": "2026-12-19",
    "co": [
      {
        "id": 1,
        "level": "A1",
        "audioText": "Bonsoir ! Je m'appelle Lina. Je suis étudiante en médecine à Ottawa. J'ai deux frères.",
        "question": "Que fait Lina ?",
        "options": {
          "A": "Elle est professeure.",
          "B": "Elle est étudiante en médecine.",
          "C": "Elle est infirmière.",
          "D": "Elle est vendeuse."
        },
        "correctAnswer": "B"
      },
      {
        "id": 2,
        "level": "A1",
        "audioText": "Le cours de français commence à huit heures trente, dans la salle douze.",
        "question": "Où a lieu le cours ?",
        "options": {
          "A": "Dans la salle 2.",
          "B": "Dans la salle 20.",
          "C": "Dans la salle 12.",
          "D": "Dans la salle 10."
        },
        "correctAnswer": "C"
      },
      {
        "id": 3,
        "level": "A1",
        "audioText": "— Combien coûte ce pull ? — Trente-cinq dollars, madame.",
        "question": "Combien coûte le pull ?",
        "options": {
          "A": "35 $.",
          "B": "25 $.",
          "C": "45 $.",
          "D": "53 $."
        },
        "correctAnswer": "A"
      },
      {
        "id": 4,
        "level": "A1",
        "audioText": "Il fait très froid aujourd'hui : moins quinze degrés. N'oubliez pas vos gants et votre bonnet !",
        "question": "Quel temps fait-il ?",
        "options": {
          "A": "Il fait chaud.",
          "B": "Il pleut.",
          "C": "Il y a du vent.",
          "D": "Il fait très froid."
        },
        "correctAnswer": "D"
      },
      {
        "id": 5,
        "level": "A2",
        "audioText": "Bonjour, c'est Julie, de l'agence immobilière. L'appartement de la rue Saint-Denis est toujours disponible. Vous pouvez le visiter demain à dix-sept heures. Rappelez-moi pour confirmer.",
        "question": "Pourquoi Julie appelle-t-elle ?",
        "options": {
          "A": "Pour proposer une visite d'appartement.",
          "B": "Pour vendre une maison.",
          "C": "Pour annuler un rendez-vous.",
          "D": "Pour demander le loyer."
        },
        "correctAnswer": "A"
      },
      {
        "id": 6,
        "level": "A2",
        "audioText": "Mesdames et messieurs, le vol huit cent soixante-douze à destination de Paris est retardé d'une heure. L'embarquement se fera porte vingt-deux à dix-huit heures quarante-cinq.",
        "question": "Qu'apprend-on sur le vol ?",
        "options": {
          "A": "Il est annulé.",
          "B": "Il a une heure de retard.",
          "C": "Il change de destination.",
          "D": "Il part plus tôt."
        },
        "correctAnswer": "B"
      },
      {
        "id": 7,
        "level": "A2",
        "audioText": "Le samedi, je me lève tard, vers dix heures. Ensuite, je fais les courses au marché et l'après-midi, je joue au soccer avec des amis.",
        "question": "Que fait la personne le samedi après-midi ?",
        "options": {
          "A": "Elle fait les courses.",
          "B": "Elle dort.",
          "C": "Elle joue au soccer.",
          "D": "Elle travaille."
        },
        "correctAnswer": "C"
      },
      {
        "id": 8,
        "level": "A2",
        "audioText": "La pharmacie du Centre est maintenant ouverte vingt-quatre heures sur vingt-quatre, sept jours sur sept.",
        "question": "Quand la pharmacie est-elle ouverte ?",
        "options": {
          "A": "Du lundi au vendredi.",
          "B": "Le jour seulement.",
          "C": "Le week-end seulement.",
          "D": "Tout le temps."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "audioText": "— Tu viens au cinéma ce soir ? — J'aimerais bien, mais je dois préparer mon examen de demain. On peut y aller samedi ?",
        "question": "Pourquoi la personne refuse-t-elle ?",
        "options": {
          "A": "Elle doit réviser un examen.",
          "B": "Elle est malade.",
          "C": "Elle n'aime pas le cinéma.",
          "D": "Elle travaille ce soir."
        },
        "correctAnswer": "A"
      },
      {
        "id": 10,
        "level": "A2",
        "audioText": "Pour vous inscrire au cours de natation, remplissez le formulaire en ligne et payez les frais de cinquante dollars avant le premier septembre.",
        "question": "Que faut-il faire pour s'inscrire ?",
        "options": {
          "A": "Venir sur place.",
          "B": "Remplir un formulaire en ligne et payer.",
          "C": "Téléphoner au club.",
          "D": "Envoyer une lettre."
        },
        "correctAnswer": "B"
      },
      {
        "id": 11,
        "level": "B1",
        "audioText": "Nous informons notre clientèle que le service client sera fermé lundi en raison d'un jour férié. Pour toute urgence, vous pouvez utiliser notre clavardage en ligne, disponible jusqu'à vingt heures.",
        "question": "Que peut-on faire lundi en cas d'urgence ?",
        "options": {
          "A": "Appeler le service client.",
          "B": "Utiliser le clavardage en ligne.",
          "C": "Se rendre au magasin.",
          "D": "Envoyer un courrier."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "audioText": "Quand j'ai commencé à travailler comme infirmière à Winnipeg, le plus difficile n'était pas la langue, mais les horaires de nuit. Aujourd'hui, j'ai trouvé un équilibre et j'adore mon métier.",
        "question": "Qu'est-ce qui était le plus difficile pour elle ?",
        "options": {
          "A": "La langue.",
          "B": "Les collègues.",
          "C": "Les horaires de nuit.",
          "D": "Le salaire."
        },
        "correctAnswer": "C"
      },
      {
        "id": 13,
        "level": "B1",
        "audioText": "La bibliothèque lance un club de conversation en français chaque mercredi soir. L'activité est gratuite, mais les places sont limitées à quinze participants. Inscription obligatoire à l'accueil.",
        "question": "Que faut-il savoir sur cette activité ?",
        "options": {
          "A": "Elle est payante.",
          "B": "Elle a lieu le samedi.",
          "C": "Elle est réservée aux enfants.",
          "D": "Il faut s'inscrire car les places sont limitées."
        },
        "correctAnswer": "D"
      },
      {
        "id": 14,
        "level": "B1",
        "audioText": "— Alors, ce nouveau travail ? — Franchement, l'ambiance est excellente et mes collègues sont très sympathiques. Le seul problème, c'est le trajet : une heure et demie de bus chaque matin.",
        "question": "Quel inconvénient la personne mentionne-t-elle ?",
        "options": {
          "A": "Le long trajet.",
          "B": "L'ambiance.",
          "C": "Les collègues.",
          "D": "Le salaire."
        },
        "correctAnswer": "A"
      },
      {
        "id": 15,
        "level": "B1",
        "audioText": "En raison de travaux sur la ligne verte, le métro ne circulera pas entre les stations Berri et Frontenac ce week-end. Des autobus de remplacement seront mis à la disposition des usagers.",
        "question": "Que propose-t-on aux usagers ?",
        "options": {
          "A": "Des billets gratuits.",
          "B": "Des taxis.",
          "C": "Des autobus de remplacement.",
          "D": "Un remboursement."
        },
        "correctAnswer": "C"
      },
      {
        "id": 16,
        "level": "B1",
        "audioText": "Je cherche une colocataire pour partager un grand appartement près de l'université. Le loyer est de sept cents dollars par mois, électricité comprise. Je suis non-fumeuse et j'aime le calme.",
        "question": "Qu'est-ce qui est inclus dans le loyer ?",
        "options": {
          "A": "Internet.",
          "B": "L'électricité.",
          "C": "Le stationnement.",
          "D": "Les meubles."
        },
        "correctAnswer": "B"
      },
      {
        "id": 17,
        "level": "B1",
        "audioText": "Selon un sondage, de plus en plus de jeunes Canadiens préfèrent passer leurs vacances au pays plutôt qu'à l'étranger. Ils évoquent des raisons économiques, mais aussi l'envie de découvrir les régions proches de chez eux.",
        "question": "Pourquoi ces jeunes restent-ils au pays ?",
        "options": {
          "A": "Pour des raisons économiques et pour découvrir les régions proches.",
          "B": "Par peur de l'avion.",
          "C": "Par manque de temps.",
          "D": "À cause d'obligations professionnelles."
        },
        "correctAnswer": "A"
      },
      {
        "id": 18,
        "level": "B1",
        "audioText": "Bonjour, je vous appelle au sujet de la réunion de parents de jeudi. Je ne pourrai pas être présente, car je travaille ce soir-là. Serait-il possible d'avoir un rendez-vous individuel avec l'enseignante la semaine prochaine ?",
        "question": "Que demande la mère ?",
        "options": {
          "A": "Changer son enfant de classe.",
          "B": "Obtenir les notes de son enfant.",
          "C": "Reporter la réunion pour tous les parents.",
          "D": "Un rendez-vous individuel avec l'enseignante."
        },
        "correctAnswer": "D"
      },
      {
        "id": 19,
        "level": "B1",
        "audioText": "Ce restaurant a ouvert il y a seulement trois mois, mais il est déjà complet tous les soirs. Le chef propose une cuisine fusion qui mélange les saveurs libanaises et québécoises.",
        "question": "Qu'est-ce qui caractérise ce restaurant ?",
        "options": {
          "A": "Il existe depuis longtemps.",
          "B": "Il est souvent vide.",
          "C": "Il mélange les cuisines libanaise et québécoise.",
          "D": "Il ne sert que le midi."
        },
        "correctAnswer": "C"
      },
      {
        "id": 20,
        "level": "B2",
        "audioText": "Les employeurs sont de plus en plus nombreux à reconnaître les diplômes étrangers, mais le processus reste long et coûteux. Plusieurs organismes réclament la création d'un guichet unique pour simplifier les démarches des nouveaux arrivants.",
        "question": "Que réclament les organismes ?",
        "options": {
          "A": "La suppression des diplômes.",
          "B": "Un guichet unique pour simplifier les démarches.",
          "C": "Des diplômes moins chers.",
          "D": "Davantage de cours de langue."
        },
        "correctAnswer": "B"
      },
      {
        "id": 21,
        "level": "B2",
        "audioText": "L'été dernier a été marqué par des feux de forêt d'une ampleur inédite. Les experts estiment que ces épisodes risquent de se multiplier et appellent les municipalités à revoir leurs plans d'urgence.",
        "question": "Que demandent les experts ?",
        "options": {
          "A": "Que les municipalités revoient leurs plans d'urgence.",
          "B": "Qu'on interdise le camping.",
          "C": "Qu'on plante davantage d'arbres.",
          "D": "Qu'on cesse de construire en forêt."
        },
        "correctAnswer": "A"
      },
      {
        "id": 22,
        "level": "B2",
        "audioText": "J'ai longtemps hésité avant de me lancer en affaires. Ce qui m'a finalement décidée, c'est un programme de mentorat : un entrepreneur expérimenté m'a accompagnée pendant un an, ce qui m'a évité bien des erreurs.",
        "question": "Qu'est-ce qui l'a finalement décidée ?",
        "options": {
          "A": "Un prêt bancaire avantageux.",
          "B": "Une formation universitaire.",
          "C": "Le soutien de sa famille.",
          "D": "Un programme de mentorat."
        },
        "correctAnswer": "D"
      },
      {
        "id": 23,
        "level": "B2",
        "audioText": "La province annonce une hausse du nombre de places en garderie subventionnée. Si les familles se réjouissent, les éducatrices rappellent que sans amélioration de leurs conditions de travail, il sera difficile de trouver le personnel nécessaire.",
        "question": "Que rappellent les éducatrices ?",
        "options": {
          "A": "Qu'il y a déjà trop de places.",
          "B": "Que les tarifs sont trop élevés.",
          "C": "Que le recrutement sera difficile sans meilleures conditions de travail.",
          "D": "Que les garderies doivent fermer plus tôt."
        },
        "correctAnswer": "C"
      },
      {
        "id": 24,
        "level": "B2",
        "audioText": "Contrairement à ce que l'on pourrait penser, les personnes âgées sont de plus en plus présentes sur les réseaux sociaux. Pour beaucoup, c'est un moyen de rompre l'isolement et de rester en contact avec leurs petits-enfants.",
        "question": "Que permettent surtout les réseaux sociaux aux personnes âgées ?",
        "options": {
          "A": "De rompre l'isolement et de garder le contact avec leur famille.",
          "B": "De trouver un emploi.",
          "C": "De faire leurs achats.",
          "D": "De suivre l'actualité."
        },
        "correctAnswer": "A"
      },
      {
        "id": 25,
        "level": "B2",
        "audioText": "Notre entreprise a remplacé les évaluations annuelles par des rencontres mensuelles plus courtes. Les employés reçoivent ainsi une rétroaction régulière, et les gestionnaires peuvent corriger rapidement les difficultés.",
        "question": "Quel est l'avantage de ce changement ?",
        "options": {
          "A": "Moins de réunions.",
          "B": "Une rétroaction plus régulière.",
          "C": "Des salaires plus élevés.",
          "D": "Moins de travail pour les gestionnaires."
        },
        "correctAnswer": "B"
      },
      {
        "id": 26,
        "level": "B2",
        "audioText": "La popularité croissante du vélo d'hiver surprend. Grâce au déneigement des pistes cyclables et à des pneus adaptés, de plus en plus de cyclistes roulent même par grand froid.",
        "question": "Qu'est-ce qui explique ce phénomène ?",
        "options": {
          "A": "La gratuité des vélos.",
          "B": "Des hivers plus doux.",
          "C": "Le déneigement des pistes et des pneus adaptés.",
          "D": "L'interdiction des voitures en ville."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "audioText": "— Tu crois vraiment qu'il faut interdire les téléphones à l'école ? — Interdire, non, mais encadrer, oui. Utilisé intelligemment, le téléphone peut même devenir un outil pédagogique.",
        "question": "Quelle est la position de la deuxième personne ?",
        "options": {
          "A": "Elle souhaite encadrer leur usage plutôt que les interdire.",
          "B": "Elle veut une interdiction totale.",
          "C": "Elle est indifférente à la question.",
          "D": "Elle souhaite un usage sans limite."
        },
        "correctAnswer": "A"
      },
      {
        "id": 28,
        "level": "B2",
        "audioText": "Le musée propose désormais des visites adaptées aux personnes malvoyantes : maquettes tactiles, descriptions audio et parcours sonores. Une initiative saluée par les associations, qui espèrent la voir se généraliser.",
        "question": "Que souhaitent les associations ?",
        "options": {
          "A": "Que le musée devienne gratuit.",
          "B": "Que les visites guidées soient supprimées.",
          "C": "Qu'on embauche plus de guides.",
          "D": "Que l'initiative se généralise."
        },
        "correctAnswer": "D"
      },
      {
        "id": 29,
        "level": "B2",
        "audioText": "Avec la hausse du coût de la vie, de nombreux étudiants se tournent vers les banques alimentaires de leur campus. Les universités, de leur côté, multiplient les épiceries solidaires et les repas à prix réduit.",
        "question": "Que font les universités ?",
        "options": {
          "A": "Elles augmentent leurs frais.",
          "B": "Elles développent des épiceries solidaires et des repas à prix réduit.",
          "C": "Elles ferment leurs cafétérias.",
          "D": "Elles offrent des bourses à tous les étudiants."
        },
        "correctAnswer": "B"
      },
      {
        "id": 30,
        "level": "C1",
        "audioText": "Si le télétravail a libéré de nombreux salariés des contraintes du bureau, il a aussi brouillé la frontière entre sphère privée et sphère professionnelle. Certains pays ont d'ailleurs reconnu un droit à la déconnexion, admettant implicitement que la technologie, loin d'affranchir, peut asservir.",
        "question": "Que suggère l'intervenant ?",
        "options": {
          "A": "Le télétravail devrait être interdit.",
          "B": "La technologie libère nécessairement les salariés.",
          "C": "La technologie peut asservir, d'où le droit à la déconnexion.",
          "D": "Les lois sur le travail sont inutiles."
        },
        "correctAnswer": "C"
      },
      {
        "id": 31,
        "level": "C1",
        "audioText": "L'engouement pour les émissions culinaires télévisées est paradoxal : jamais on n'a autant regardé cuisiner, et jamais on n'a aussi peu cuisiné soi-même. Pour certains sociologues, ces programmes relèvent moins de l'apprentissage que du spectacle.",
        "question": "Quel paradoxe est souligné ?",
        "options": {
          "A": "On regarde beaucoup cuisiner, mais on cuisine peu soi-même.",
          "B": "Ces émissions apprennent vraiment à cuisiner.",
          "C": "Les gens cuisinent davantage qu'avant.",
          "D": "Les émissions culinaires disparaissent."
        },
        "correctAnswer": "A"
      },
      {
        "id": 32,
        "level": "C1",
        "audioText": "La valorisation des métiers manuels passe moins par des campagnes de communication que par une revalorisation concrète : salaires, conditions de travail et passerelles vers la formation continue. Sans cela, les discours resteront lettre morte.",
        "question": "Que pense l'intervenant ?",
        "options": {
          "A": "Les campagnes de communication suffisent.",
          "B": "Des améliorations concrètes sont nécessaires pour valoriser ces métiers.",
          "C": "Les métiers manuels vont disparaître.",
          "D": "La formation continue est inutile."
        },
        "correctAnswer": "B"
      },
      {
        "id": 33,
        "level": "C1",
        "audioText": "L'écrivaine explique qu'écrire dans sa langue d'adoption lui a offert une forme de liberté : débarrassée des automatismes et des tabous de sa langue maternelle, elle ose aborder des sujets qu'elle n'aurait jamais évoqués autrement.",
        "question": "Qu'apporte à l'écrivaine sa langue d'adoption ?",
        "options": {
          "A": "Un public plus large.",
          "B": "Une écriture plus simple.",
          "C": "Des revenus plus élevés.",
          "D": "Une liberté nouvelle face aux tabous."
        },
        "correctAnswer": "D"
      },
      {
        "id": 34,
        "level": "C1",
        "audioText": "Les applications de rencontre ont profondément transformé la manière dont les couples se forment. Pour la sociologue interrogée, elles n'ont pas tant aboli le hasard qu'elles ne l'ont reconfiguré : la rencontre demeure imprévisible, mais elle s'opère désormais dans un cadre algorithmique.",
        "question": "Que pense la sociologue ?",
        "options": {
          "A": "Elles ont totalement supprimé le hasard.",
          "B": "Rien n'a changé dans la formation des couples.",
          "C": "Le hasard demeure, mais dans un cadre algorithmique.",
          "D": "Les algorithmes garantissent le partenaire idéal."
        },
        "correctAnswer": "C"
      },
      {
        "id": 35,
        "level": "C1",
        "audioText": "Faut-il voir dans la multiplication des festivals régionaux une revitalisation culturelle des territoires ? En partie seulement : nombre d'entre eux dépendent de subventions précaires et attirent surtout un public venu des grandes villes, sans véritable retombée durable pour les habitants.",
        "question": "Quelle est la position de l'intervenant ?",
        "options": {
          "A": "Leur effet est limité : financements fragiles et peu de retombées locales.",
          "B": "Ils revitalisent durablement les territoires.",
          "C": "Ils attirent surtout les habitants locaux.",
          "D": "Ils devraient être supprimés."
        },
        "correctAnswer": "A"
      },
      {
        "id": 36,
        "level": "C2",
        "audioText": "On a coutume d'opposer mémoire et oubli, comme si l'une était une vertu et l'autre une défaillance. C'est méconnaître que l'oubli participe de la mémoire elle-même : sans tri, sans effacement, aucun souvenir ne saurait prendre sens.",
        "question": "Quelle est la thèse défendue ?",
        "options": {
          "A": "L'oubli est une simple défaillance.",
          "B": "Une bonne mémoire conserve tout.",
          "C": "Mémoire et oubli n'ont aucun lien.",
          "D": "L'oubli est une composante nécessaire de la mémoire."
        },
        "correctAnswer": "D"
      },
      {
        "id": 37,
        "level": "C2",
        "audioText": "Il y aurait quelque naïveté à croire que la gratuité des services numériques relève de la générosité : lorsque le produit ne coûte rien, c'est bien souvent l'utilisateur, ou plutôt son attention et ses données, qui fait l'objet de la transaction.",
        "question": "Quelle idée l'intervenant exprime-t-il ?",
        "options": {
          "A": "Les services numériques gratuits sont généreux.",
          "B": "L'utilisateur paie avec son attention et ses données.",
          "C": "Les services gratuits sont de mauvaise qualité.",
          "D": "Tous les services devraient être payants."
        },
        "correctAnswer": "B"
      },
      {
        "id": 38,
        "level": "C2",
        "audioText": "Que la ville se reconstruise sans cesse sur elle-même n'a rien d'une anomalie ; c'est au contraire sa condition d'existence. Vouloir la figer au nom du patrimoine, c'est risquer d'en faire un musée à ciel ouvert, admirable mais désertée par ceux qui la faisaient vivre.",
        "question": "Qu'est-ce que l'intervenant redoute ?",
        "options": {
          "A": "Une ville figée, transformée en musée et désertée.",
          "B": "La destruction du patrimoine.",
          "C": "Une croissance urbaine trop lente.",
          "D": "Le manque de musées."
        },
        "correctAnswer": "A"
      },
      {
        "id": 39,
        "level": "C2",
        "audioText": "La science ne progresse pas par accumulation tranquille de certitudes, mais par la remise en cause méthodique de ce que l'on croyait acquis. Le doute n'en est pas l'ennemi : il en est le moteur.",
        "question": "Quelle est la thèse défendue ?",
        "options": {
          "A": "La science accumule des certitudes définitives.",
          "B": "Le doute freine la recherche.",
          "C": "Le doute est le moteur du progrès scientifique.",
          "D": "Les acquis scientifiques ne doivent pas être remis en cause."
        },
        "correctAnswer": "C"
      }
    ],
    "ce": [
      {
        "id": 1,
        "level": "A1",
        "text": "Fermé pour congés du 1er au 15 août.\nRéouverture le 16 août. Merci !\nBoulangerie Martin",
        "question": "Quand la boulangerie rouvre-t-elle ?",
        "options": {
          "A": "Le 1er août.",
          "B": "Le 15 août.",
          "C": "Le 16 août.",
          "D": "Le 6 août."
        },
        "correctAnswer": "C"
      },
      {
        "id": 2,
        "level": "A1",
        "text": "Bonjour Paul, ton rendez-vous chez le dentiste est mardi à 10 h. N'oublie pas ! Marie",
        "question": "Quel jour est le rendez-vous ?",
        "options": {
          "A": "Mardi.",
          "B": "Lundi.",
          "C": "Jeudi.",
          "D": "Samedi."
        },
        "correctAnswer": "A"
      },
      {
        "id": 3,
        "level": "A1",
        "text": "Billet d'autobus : 3,75 $. Valable 2 heures.",
        "question": "Combien de temps le billet est-il valable ?",
        "options": {
          "A": "1 heure.",
          "B": "3 heures.",
          "C": "4 heures.",
          "D": "2 heures."
        },
        "correctAnswer": "D"
      },
      {
        "id": 4,
        "level": "A1",
        "text": "Il est interdit de manger et de boire dans la bibliothèque.",
        "question": "Qu'est-ce qui est interdit ?",
        "options": {
          "A": "Lire.",
          "B": "Manger et boire.",
          "C": "Parler.",
          "D": "Utiliser un ordinateur."
        },
        "correctAnswer": "B"
      },
      {
        "id": 5,
        "level": "A2",
        "text": "Salut Omar !\nOn organise un pique-nique dimanche au parc La Fontaine. Chacun apporte quelque chose : toi, tu peux prendre les boissons ? Rendez-vous à midi devant le lac.\nSarah",
        "question": "Que doit apporter Omar ?",
        "options": {
          "A": "Des sandwichs.",
          "B": "Des boissons.",
          "C": "Un dessert.",
          "D": "Des assiettes."
        },
        "correctAnswer": "B"
      },
      {
        "id": 6,
        "level": "A2",
        "text": "SOLDES — Chaussures pour enfants : -50 % jusqu'au 31 janvier. Aucun échange pendant la période des soldes.",
        "question": "Qu'est-ce qui n'est pas possible pendant les soldes ?",
        "options": {
          "A": "Payer par carte.",
          "B": "Acheter pour les adultes.",
          "C": "Échanger les articles.",
          "D": "Essayer les chaussures."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "text": "Cours de cuisine du monde\nLundi : cuisine marocaine — Mercredi : cuisine mexicaine — Vendredi : cuisine japonaise.\n25 $ par cours, ingrédients inclus.",
        "question": "Quel jour peut-on apprendre la cuisine mexicaine ?",
        "options": {
          "A": "Le mercredi.",
          "B": "Le lundi.",
          "C": "Le vendredi.",
          "D": "Le samedi."
        },
        "correctAnswer": "A"
      },
      {
        "id": 8,
        "level": "A2",
        "text": "Chers voisins,\nNous fêtons l'anniversaire de notre fils samedi soir. Il y aura peut-être un peu de bruit jusqu'à 23 h. Merci de votre compréhension !\nFamille Nguyen",
        "question": "Pourquoi la famille écrit-elle ce message ?",
        "options": {
          "A": "Pour inviter les voisins.",
          "B": "Pour se plaindre du bruit.",
          "C": "Pour vendre son appartement.",
          "D": "Pour prévenir d'un possible bruit."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "text": "Perdu : petit chat gris avec un collier rouge, près de la rue des Érables. Si vous le trouvez, appelez Léa au 418 555 0144. Récompense.",
        "question": "Que cherche Léa ?",
        "options": {
          "A": "Son chien.",
          "B": "Son chat.",
          "C": "Un collier.",
          "D": "Ses clés."
        },
        "correctAnswer": "B"
      },
      {
        "id": 10,
        "level": "A2",
        "text": "Ma nouvelle école est super ! Les professeurs sont gentils et il y a une grande bibliothèque. Mais la cafétéria n'est pas très bonne, alors j'apporte mon repas.",
        "question": "Qu'est-ce qui ne plaît pas à l'élève ?",
        "options": {
          "A": "La cafétéria.",
          "B": "Les professeurs.",
          "C": "La bibliothèque.",
          "D": "Les horaires."
        },
        "correctAnswer": "A"
      },
      {
        "id": 11,
        "level": "B1",
        "text": "Objet : Confirmation de réservation\nMadame Haddad,\nNous avons le plaisir de confirmer votre réservation d'une chambre double du 12 au 15 mars. Le petit-déjeuner est inclus. L'annulation est gratuite jusqu'à 48 heures avant votre arrivée.\nHôtel du Parc",
        "question": "Jusqu'à quand peut-on annuler gratuitement ?",
        "options": {
          "A": "La veille de l'arrivée.",
          "B": "48 heures avant l'arrivée.",
          "C": "Une semaine avant l'arrivée.",
          "D": "Jamais."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "text": "Avis aux usagers : à partir du 1er avril, les cartes de transport mensuelles pourront être rechargées directement sur téléphone grâce à l'application officielle. Les guichets resteront ouverts pour les personnes qui le souhaitent.",
        "question": "Qu'est-ce qui change le 1er avril ?",
        "options": {
          "A": "Les guichets ferment définitivement.",
          "B": "Les tarifs augmentent.",
          "C": "La recharge sera possible sur téléphone.",
          "D": "Les cartes mensuelles sont supprimées."
        },
        "correctAnswer": "C"
      },
      {
        "id": 13,
        "level": "B1",
        "text": "J'ai suivi un programme de francisation pendant six mois. Les cours étaient intensifs, mais très bien organisés. Ce que j'ai le plus apprécié, ce sont les sorties culturelles : visites de musées, théâtre, cabane à sucre… J'ai appris autant dehors qu'en classe !",
        "question": "Qu'est-ce que la personne a le plus apprécié ?",
        "options": {
          "A": "Les examens réguliers.",
          "B": "Les devoirs écrits.",
          "C": "Les horaires souples.",
          "D": "Les sorties culturelles."
        },
        "correctAnswer": "D"
      },
      {
        "id": 14,
        "level": "B1",
        "text": "La ville offre une subvention allant jusqu'à 150 $ pour l'achat de couches lavables. Pour en bénéficier, il suffit de présenter la facture d'achat et une preuve de résidence avant le premier anniversaire de l'enfant.",
        "question": "Que faut-il présenter pour obtenir la subvention ?",
        "options": {
          "A": "La facture et une preuve de résidence.",
          "B": "Un certificat de naissance.",
          "C": "Une lettre de l'employeur.",
          "D": "Aucun document."
        },
        "correctAnswer": "A"
      },
      {
        "id": 15,
        "level": "B1",
        "text": "Recherche animateurs pour camp de jour. Âge minimum : 17 ans. Une formation en premiers soins est exigée ; elle peut être suivie gratuitement avant le début du camp. Salaire : 17 $ de l'heure.",
        "question": "Que doit avoir l'animateur ?",
        "options": {
          "A": "Un diplôme universitaire.",
          "B": "Une formation en premiers soins.",
          "C": "Une voiture.",
          "D": "De l'expérience en camp."
        },
        "correctAnswer": "B"
      },
      {
        "id": 16,
        "level": "B1",
        "text": "Bonjour à toutes et à tous,\nÀ la suite de plusieurs plaintes, nous rappelons que le stationnement devant l'entrée principale est réservé aux livraisons. Les employés doivent utiliser le stationnement situé derrière le bâtiment. Merci de respecter cette consigne.\nLa direction",
        "question": "Où les employés doivent-ils se garer ?",
        "options": {
          "A": "Devant l'entrée principale.",
          "B": "Dans la rue voisine.",
          "C": "Derrière le bâtiment.",
          "D": "Au centre commercial."
        },
        "correctAnswer": "C"
      },
      {
        "id": 17,
        "level": "B1",
        "text": "Le marché public de la ville accueille chaque samedi une cinquantaine de producteurs locaux. En plus des fruits et légumes, on y trouve des fromages, du miel et des produits de l'érable. Les sacs réutilisables sont fortement encouragés.",
        "question": "Que recommande-t-on aux visiteurs ?",
        "options": {
          "A": "Apporter des sacs réutilisables.",
          "B": "Venir très tôt.",
          "C": "Payer en espèces.",
          "D": "Réserver à l'avance."
        },
        "correctAnswer": "A"
      },
      {
        "id": 18,
        "level": "B1",
        "text": "Chère Madame Roy,\nJe vous remercie pour votre accueil lors de mon stage dans votre entreprise. Grâce à vous, j'ai découvert le métier de comptable et j'ai confirmé mon choix d'études. J'espère avoir l'occasion de travailler à nouveau avec votre équipe.\nKarim Belkacem",
        "question": "Pourquoi Karim écrit-il ?",
        "options": {
          "A": "Pour demander un emploi.",
          "B": "Pour remercier de son stage.",
          "C": "Pour se plaindre.",
          "D": "Pour annuler un stage."
        },
        "correctAnswer": "B"
      },
      {
        "id": 19,
        "level": "B1",
        "text": "Une étude montre que les enfants qui lisent au moins vingt minutes par jour enrichissent considérablement leur vocabulaire. Les chercheurs recommandent aux parents de lire avec leurs enfants, même lorsque ceux-ci savent déjà lire seuls.",
        "question": "Que recommandent les chercheurs ?",
        "options": {
          "A": "Interdire les écrans aux enfants.",
          "B": "Acheter davantage de livres.",
          "C": "Lire uniquement avant le coucher.",
          "D": "Lire avec ses enfants même s'ils savent déjà lire."
        },
        "correctAnswer": "D"
      },
      {
        "id": 20,
        "level": "B2",
        "text": "Le covoiturage domicile-travail peine à décoller. En cause : des horaires de plus en plus flexibles qui compliquent la coordination entre collègues, mais aussi un attachement persistant à l'autonomie que procure la voiture individuelle.",
        "question": "Pourquoi le covoiturage peine-t-il à se développer ?",
        "options": {
          "A": "Il coûte trop cher.",
          "B": "À cause des horaires flexibles et de l'attachement à l'autonomie.",
          "C": "Par manque d'applications.",
          "D": "Parce que les employeurs l'interdisent."
        },
        "correctAnswer": "B"
      },
      {
        "id": 21,
        "level": "B2",
        "text": "Longtemps perçu comme un simple loisir, le jardinage est aujourd'hui recommandé par certains professionnels de la santé. Ses bienfaits sur le stress et l'humeur sont désormais bien documentés, au point que des hôpitaux aménagent des jardins thérapeutiques.",
        "question": "Que montre le texte ?",
        "options": {
          "A": "Ses bienfaits sur le stress et l'humeur sont reconnus.",
          "B": "C'est un loisir dépassé.",
          "C": "Les hôpitaux s'en méfient.",
          "D": "Il augmente le stress."
        },
        "correctAnswer": "A"
      },
      {
        "id": 22,
        "level": "B2",
        "text": "La semaine de relâche, attendue par les élèves, représente un casse-tête pour de nombreux parents qui travaillent. Pour y répondre, plusieurs municipalités proposent des camps à prix modique, dont les places s'envolent toutefois en quelques heures.",
        "question": "Quel problème demeure ?",
        "options": {
          "A": "Les camps sont trop coûteux.",
          "B": "Les enfants refusent d'y aller.",
          "C": "Les places sont prises en quelques heures.",
          "D": "Les camps n'existent plus."
        },
        "correctAnswer": "C"
      },
      {
        "id": 23,
        "level": "B2",
        "text": "Le français québécois compte de nombreux anglicismes, mais il se distingue aussi, paradoxalement, par une vigilance particulière à leur égard : c'est au Québec que l'on dit « courriel » plutôt que « e-mail » et « magasiner » plutôt que « faire du shopping ».",
        "question": "Quel paradoxe le texte relève-t-il ?",
        "options": {
          "A": "Le Québec n'emploie aucun anglicisme.",
          "B": "Le Québec emploie des anglicismes mais crée aussi des équivalents français.",
          "C": "La France invente plus de mots que le Québec.",
          "D": "Le français québécois est proche de l'anglais."
        },
        "correctAnswer": "B"
      },
      {
        "id": 24,
        "level": "B2",
        "text": "Afin de réduire le gaspillage, plusieurs épiceries vendent désormais à prix réduit les fruits et légumes « moches », parfaitement comestibles mais refusés jusqu'ici pour leur apparence. L'initiative séduit les consommateurs soucieux de leur budget comme de l'environnement.",
        "question": "De quels produits s'agit-il ?",
        "options": {
          "A": "De produits périmés.",
          "B": "De produits importés.",
          "C": "De produits biologiques haut de gamme.",
          "D": "De fruits et légumes à l'apparence imparfaite."
        },
        "correctAnswer": "D"
      },
      {
        "id": 25,
        "level": "B2",
        "text": "Bien que la majorité des Canadiens se disent préoccupés par l'environnement, leurs comportements quotidiens ne suivent pas toujours. Les chercheurs parlent d'un « fossé entre intentions et actions », qu'ils expliquent notamment par le coût et la complexité des choix écologiques.",
        "question": "Comment les chercheurs expliquent-ils ce fossé ?",
        "options": {
          "A": "Par le coût et la complexité des choix écologiques.",
          "B": "Par l'indifférence générale.",
          "C": "Par le manque d'information.",
          "D": "Par le climat froid."
        },
        "correctAnswer": "A"
      },
      {
        "id": 26,
        "level": "B2",
        "text": "De nombreuses entreprises proposent désormais des congés pour engagement bénévole. Au-delà de l'image positive qu'elles en retirent, elles constatent un effet sur la motivation et le sentiment d'appartenance de leurs employés.",
        "question": "Quel effet les entreprises constatent-elles ?",
        "options": {
          "A": "Une baisse de productivité.",
          "B": "Une meilleure motivation et un sentiment d'appartenance.",
          "C": "Davantage de démissions.",
          "D": "Des coûts plus élevés."
        },
        "correctAnswer": "B"
      },
      {
        "id": 27,
        "level": "B2",
        "text": "Les balados connaissent un succès fulgurant. Leur atout principal : pouvoir être écoutés en faisant autre chose, que ce soit dans les transports, en cuisinant ou en faisant du sport.",
        "question": "Quel est l'atout principal des balados ?",
        "options": {
          "A": "Leur gratuité totale.",
          "B": "Leur qualité sonore.",
          "C": "La possibilité de les écouter en faisant autre chose.",
          "D": "Leur durée très courte."
        },
        "correctAnswer": "C"
      },
      {
        "id": 28,
        "level": "B2",
        "text": "L'école a mis fin aux devoirs à la maison au primaire. Les enseignants consacrent désormais du temps en classe à la pratique, ce qui, selon la direction, réduit les inégalités entre les élèves qui bénéficient d'un soutien familial et les autres.",
        "question": "Selon la direction, que permet cette mesure ?",
        "options": {
          "A": "De réduire les inégalités entre élèves.",
          "B": "D'augmenter le travail des parents.",
          "C": "D'améliorer toutes les notes.",
          "D": "D'allonger la journée scolaire."
        },
        "correctAnswer": "A"
      },
      {
        "id": 29,
        "level": "B2",
        "text": "La tendance du « minimalisme » invite à posséder moins d'objets pour vivre mieux. Ses adeptes affirment gagner en temps, en argent et en sérénité, même si ses détracteurs y voient parfois un luxe réservé à ceux qui peuvent se permettre de racheter ce dont ils se sont débarrassés.",
        "question": "Que lui reprochent ses détracteurs ?",
        "options": {
          "A": "Il fait perdre du temps.",
          "B": "Il nuit à l'environnement.",
          "C": "Il rend malheureux.",
          "D": "C'est un luxe réservé à ceux qui peuvent racheter."
        },
        "correctAnswer": "D"
      },
      {
        "id": 30,
        "level": "C1",
        "text": "La réussite scolaire est souvent présentée comme le fruit du seul mérite individuel. Cette vision occulte pourtant le poids des ressources familiales — capital culturel, disponibilité des parents, conditions de logement — qui conditionnent en amont les chances de chacun.",
        "question": "Que critique l'auteur ?",
        "options": {
          "A": "Une vision du mérite qui ignore les inégalités de départ.",
          "B": "Le manque d'effort des élèves.",
          "C": "Le travail des enseignants.",
          "D": "Des examens trop faciles."
        },
        "correctAnswer": "A"
      },
      {
        "id": 31,
        "level": "C1",
        "text": "La traduction automatique a fait des progrès spectaculaires, au point que certains prédisent la fin du métier de traducteur. C'est oublier que la traduction de qualité exige une compréhension du contexte, des intentions et des sous-entendus que les machines peinent encore à saisir.",
        "question": "Que pense l'auteur ?",
        "options": {
          "A": "Le métier de traducteur va disparaître.",
          "B": "Les machines saisissent parfaitement les sous-entendus.",
          "C": "Une traduction de qualité exige encore une compréhension humaine du contexte.",
          "D": "La traduction automatique n'a pas progressé."
        },
        "correctAnswer": "C"
      },
      {
        "id": 32,
        "level": "C1",
        "text": "Le tourisme de masse menace les sites qu'il prétend célébrer. Certaines villes ont choisi d'instaurer des quotas ou des taxes d'entrée ; d'autres misent sur la promotion de destinations moins connues. Aucune solution ne fait l'unanimité, tant les intérêts économiques en jeu sont considérables.",
        "question": "Pourquoi aucune solution ne fait-elle l'unanimité ?",
        "options": {
          "A": "Les touristes refusent de payer.",
          "B": "Les enjeux économiques sont considérables.",
          "C": "Les quotas sont illégaux.",
          "D": "Les villes manquent d'idées."
        },
        "correctAnswer": "B"
      },
      {
        "id": 33,
        "level": "C1",
        "text": "Qu'on le déplore ou qu'on s'en réjouisse, l'anglais s'est imposé comme langue de la recherche scientifique. Cette hégémonie facilite les échanges, mais elle risque aussi d'appauvrir la pensée en contraignant les chercheurs à s'exprimer dans une langue qui n'est pas toujours la leur, au prix d'une perte de nuance.",
        "question": "Quel risque l'auteur évoque-t-il ?",
        "options": {
          "A": "Une hausse des coûts de publication.",
          "B": "La fin des échanges internationaux.",
          "C": "Le recul de l'anglais.",
          "D": "Une perte de nuance dans la pensée scientifique."
        },
        "correctAnswer": "D"
      },
      {
        "id": 34,
        "level": "C1",
        "text": "Le concept d'« économie circulaire » séduit par sa promesse : transformer les déchets en ressources. Encore faut-il que la réparation, le réemploi et le recyclage soient économiquement viables, ce qui suppose des incitations publiques et une conception des produits pensée dès l'origine pour durer.",
        "question": "À quelle condition l'économie circulaire peut-elle réussir ?",
        "options": {
          "A": "Augmenter la production.",
          "B": "Interdire les produits importés.",
          "C": "Des incitations publiques et des produits conçus pour durer.",
          "D": "Supprimer le recyclage."
        },
        "correctAnswer": "C"
      },
      {
        "id": 35,
        "level": "C1",
        "text": "On aurait tort de réduire la nostalgie à un repli stérile sur le passé. Bien des psychologues y voient au contraire une ressource : en réactivant des souvenirs heureux, elle renforce le sentiment de continuité de soi et peut même aider à affronter l'avenir.",
        "question": "Que pensent ces psychologues ?",
        "options": {
          "A": "La nostalgie est un repli stérile.",
          "B": "La nostalgie peut être une ressource psychologique.",
          "C": "La nostalgie empêche d'avancer.",
          "D": "La nostalgie doit être combattue."
        },
        "correctAnswer": "B"
      },
      {
        "id": 36,
        "level": "C2",
        "text": "Il est tentant de juger les sociétés du passé à l'aune de nos valeurs actuelles. Cet anachronisme moral, s'il peut nourrir une indignation légitime, nous prive cependant de comprendre la logique propre de ces sociétés — ce qui est pourtant la condition première de toute critique éclairée.",
        "question": "Que reproche l'auteur à l'anachronisme moral ?",
        "options": {
          "A": "Il empêche de comprendre la logique des sociétés passées.",
          "B": "Il est toujours illégitime.",
          "C": "Il glorifie le passé.",
          "D": "Il rend indifférent à la morale."
        },
        "correctAnswer": "A"
      },
      {
        "id": 37,
        "level": "C2",
        "text": "La transparence, érigée en vertu cardinale de la vie publique, n'est pas exempte d'effets pervers : à force d'exiger que tout soit visible, on encourage les décideurs à déplacer les véritables délibérations vers des lieux informels, échappant précisément à tout regard.",
        "question": "Quel effet pervers l'auteur relève-t-il ?",
        "options": {
          "A": "Le public se désintéresse de la vie publique.",
          "B": "Les décideurs deviennent plus honnêtes.",
          "C": "Les vraies délibérations se déplacent vers des lieux informels.",
          "D": "La transparence disparaît totalement."
        },
        "correctAnswer": "C"
      },
      {
        "id": 38,
        "level": "C2",
        "text": "Le loisir, chez les Anciens, ne s'opposait pas au travail comme le repos à l'effort : il désignait le temps libéré des nécessités, consacré à l'étude et à la vie civique. Notre conception du temps libre, réduite à la récupération et à la consommation, en est une version singulièrement appauvrie.",
        "question": "Que pense l'auteur de notre conception du temps libre ?",
        "options": {
          "A": "Elle est plus riche que celle des Anciens.",
          "B": "Elle est identique à celle des Anciens.",
          "C": "Elle est consacrée à l'étude.",
          "D": "Elle est appauvrie, réduite à la récupération et à la consommation."
        },
        "correctAnswer": "D"
      },
      {
        "id": 39,
        "level": "C2",
        "text": "Nul ne conteste que l'éducation soit un levier d'émancipation. Encore faut-il qu'elle ne se borne pas à transmettre des savoirs prêts à l'emploi, mais qu'elle forme à l'exercice du jugement — faute de quoi elle produit des individus compétents, certes, mais dociles.",
        "question": "Quelle idée l'auteur défend-il ?",
        "options": {
          "A": "L'éducation doit transmettre uniquement des savoirs utiles.",
          "B": "L'éducation doit former le jugement pour émanciper.",
          "C": "L'éducation rend toujours docile.",
          "D": "L'éducation n'émancipe pas."
        },
        "correctAnswer": "B"
      }
    ],
    "ee": [
      {
        "id": 1,
        "title": "Tâche 1 — Message",
        "prompt": "Vous organisez une petite fête pour votre anniversaire. Écrivez un message à vos amis pour les inviter : précisez la date, le lieu, le programme et ce qu'ils peuvent apporter.",
        "minWords": 60,
        "maxWords": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Article",
        "prompt": "Vous avez récemment découvert un restaurant, un café ou un lieu de loisirs dans votre ville. Rédigez un article pour un site d'avis en ligne : décrivez le lieu, racontez votre expérience et dites si vous le recommandez.",
        "minWords": 120,
        "maxWords": 150
      },
      {
        "id": 3,
        "title": "Tâche 3 — Comparaison de deux documents",
        "prompt": "Faut-il interdire les voitures dans les centres-villes ? Lisez les deux documents ci-dessous. Partie 1 (40 à 60 mots) : présentez de manière synthétique les deux points de vue. Partie 2 (80 à 120 mots) : donnez votre opinion argumentée sur la question.",
        "minWords": 120,
        "maxWords": 180,
        "documents": [
          {
            "title": "Document 1 — « Rendre la ville aux piétons »",
            "text": "Dans les villes qui ont fermé leur centre aux voitures, l'air est plus pur et le bruit a nettement diminué. Les rues piétonnes attirent les promeneurs, les terrasses se multiplient et les habitants redécouvrent le plaisir de flâner. Pour beaucoup, la qualité de vie s'est clairement améliorée."
          },
          {
            "title": "Document 2 — « Une mesure qui exclut »",
            "text": "Interdire la voiture, c'est oublier tous ceux qui en ont besoin : les personnes âgées, les familles avec de jeunes enfants ou les habitants des banlieues mal desservies par les transports en commun. Plusieurs commerçants du centre constatent aussi une baisse de leur clientèle depuis l'interdiction."
          }
        ]
      }
    ],
    "eo": [
      {
        "id": 1,
        "title": "Tâche 1 — Entretien dirigé",
        "prompt": "Parlez de votre vie quotidienne : votre travail ou vos études, vos loisirs, la ville où vous habitez et ce que vous aimeriez changer dans votre vie. (Sans préparation — 2 minutes)",
        "prepTimeSec": 0,
        "speakTimeSec": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Exercice en interaction",
        "prompt": "Vous souhaitez louer un appartement au Canada. Vous appelez le propriétaire pour obtenir des informations (loyer, charges, quartier, transports, date de disponibilité, conditions de location). Posez vos questions à l'examinateur. (2 minutes de préparation — 3 min 30 d'interaction)",
        "prepTimeSec": 120,
        "speakTimeSec": 210
      },
      {
        "id": 3,
        "title": "Tâche 3 — Expression d'un point de vue",
        "prompt": "« Apprendre une langue étrangère est plus important aujourd'hui qu'il y a vingt ans. » Êtes-vous d'accord ? Donnez votre opinion en l'appuyant sur des arguments et des exemples précis. (Sans préparation — 4 min 30)",
        "prepTimeSec": 0,
        "speakTimeSec": 270
      }
    ]
  },
  {
    "testId": "TCF_03",
    "title": "TCF Canada 3",
    "date": "2026-12-19",
    "co": [
      {
        "id": 1,
        "level": "A1",
        "audioText": "Je m'appelle Youssef. Je suis cuisinier dans un restaurant. J'aime beaucoup mon travail.",
        "question": "Quel est le métier de Youssef ?",
        "options": {
          "A": "Serveur.",
          "B": "Médecin.",
          "C": "Cuisinier.",
          "D": "Chauffeur."
        },
        "correctAnswer": "C"
      },
      {
        "id": 2,
        "level": "A1",
        "audioText": "La réunion est jeudi à quinze heures, dans la salle B.",
        "question": "Quand a lieu la réunion ?",
        "options": {
          "A": "Jeudi à 15 h.",
          "B": "Mardi à 15 h.",
          "C": "Jeudi à 5 h.",
          "D": "Vendredi à 15 h."
        },
        "correctAnswer": "A"
      },
      {
        "id": 3,
        "level": "A1",
        "audioText": "— Où est la gare, s'il vous plaît ? — C'est tout droit, puis la deuxième rue à gauche.",
        "question": "Où se trouve la gare ?",
        "options": {
          "A": "La première rue à droite.",
          "B": "La deuxième rue à droite.",
          "C": "Derrière l'église.",
          "D": "Tout droit, puis la deuxième rue à gauche."
        },
        "correctAnswer": "D"
      },
      {
        "id": 4,
        "level": "A1",
        "audioText": "Pour le dîner, je prends une soupe et une salade. Je ne mange pas de viande.",
        "question": "Que ne mange pas la personne ?",
        "options": {
          "A": "De la salade.",
          "B": "De la viande.",
          "C": "De la soupe.",
          "D": "Du pain."
        },
        "correctAnswer": "B"
      },
      {
        "id": 5,
        "level": "A2",
        "audioText": "Bonjour, ici le garage Lavoie. Votre voiture est réparée. Vous pouvez venir la chercher aujourd'hui avant dix-huit heures. Le montant total est de deux cent quarante dollars.",
        "question": "Que peut faire le client ?",
        "options": {
          "A": "Récupérer sa voiture aujourd'hui avant 18 h.",
          "B": "Venir la chercher demain.",
          "C": "Payer en ligne.",
          "D": "Louer une autre voiture."
        },
        "correctAnswer": "A"
      },
      {
        "id": 6,
        "level": "A2",
        "audioText": "Cette année, pour les vacances, nous allons à la mer, en Gaspésie. Nous partons en voiture et nous dormons sous la tente. Les enfants sont très contents !",
        "question": "Où la famille va-t-elle dormir ?",
        "options": {
          "A": "À l'hôtel.",
          "B": "Chez des amis.",
          "C": "Sous la tente.",
          "D": "Dans un chalet."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "audioText": "Attention, la piscine sera fermée toute la semaine prochaine pour nettoyage. Elle rouvrira le lundi suivant à sept heures.",
        "question": "Pourquoi la piscine sera-t-elle fermée ?",
        "options": {
          "A": "Pour des travaux de construction.",
          "B": "Pour le nettoyage.",
          "C": "Par manque de personnel.",
          "D": "Pour les vacances."
        },
        "correctAnswer": "B"
      },
      {
        "id": 8,
        "level": "A2",
        "audioText": "— Je peux t'emprunter ton vélo samedi ? — Oui, bien sûr, mais rapporte-le avant dimanche midi, j'en ai besoin pour aller travailler.",
        "question": "Quand faut-il rapporter le vélo ?",
        "options": {
          "A": "Samedi soir.",
          "B": "Lundi.",
          "C": "Dimanche soir.",
          "D": "Avant dimanche midi."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "audioText": "Le nouveau centre sportif propose des cours de yoga, de boxe et de danse. Le premier cours est gratuit pour les nouveaux membres.",
        "question": "Qu'est-ce qui est gratuit ?",
        "options": {
          "A": "Le premier cours pour les nouveaux membres.",
          "B": "Tous les cours de yoga.",
          "C": "L'abonnement annuel.",
          "D": "Les cours de boxe."
        },
        "correctAnswer": "A"
      },
      {
        "id": 10,
        "level": "A2",
        "audioText": "J'habite à la campagne depuis un an. C'est calme et l'air est pur, mais il n'y a pas de transports en commun, alors je dois toujours prendre ma voiture.",
        "question": "Quel inconvénient la personne mentionne-t-elle ?",
        "options": {
          "A": "Le bruit.",
          "B": "La pollution.",
          "C": "L'absence de transports en commun.",
          "D": "Ses voisins."
        },
        "correctAnswer": "C"
      },
      {
        "id": 11,
        "level": "B1",
        "audioText": "Votre attention, s'il vous plaît. Un enfant de cinq ans, prénommé Thomas, attend ses parents à l'accueil du centre commercial, près de l'entrée principale. Il porte un manteau bleu.",
        "question": "Où se trouve l'enfant ?",
        "options": {
          "A": "Au stationnement.",
          "B": "À l'accueil, près de l'entrée principale.",
          "C": "Au cinéma.",
          "D": "Dans un magasin de jouets."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "audioText": "Quand je suis arrivée à Moncton, j'ai été surprise par la gentillesse des gens. Dans la rue, les inconnus vous disent bonjour. Par contre, j'ai eu du mal à m'habituer à l'accent acadien !",
        "question": "Qu'est-ce qui a été difficile pour elle ?",
        "options": {
          "A": "La gentillesse des gens.",
          "B": "Le froid.",
          "C": "Le logement.",
          "D": "L'accent acadien."
        },
        "correctAnswer": "D"
      },
      {
        "id": 13,
        "level": "B1",
        "audioText": "Le centre communautaire organise une collecte de vêtements d'hiver pour les familles nouvellement arrivées. Les dons sont acceptés du lundi au vendredi, de neuf heures à dix-sept heures. Les vêtements doivent être propres et en bon état.",
        "question": "Quelle condition les dons doivent-ils respecter ?",
        "options": {
          "A": "Ils doivent être propres et en bon état.",
          "B": "Ils doivent être neufs.",
          "C": "Ils doivent être pour enfants.",
          "D": "Ils doivent être déposés le week-end."
        },
        "correctAnswer": "A"
      },
      {
        "id": 14,
        "level": "B1",
        "audioText": "— Tu as réussi ton permis de conduire ? — Non, j'ai échoué à cause du stationnement en parallèle. Mais je repasse l'examen dans un mois, et cette fois, je vais prendre des cours supplémentaires.",
        "question": "Que va faire la personne ?",
        "options": {
          "A": "Abandonner le permis.",
          "B": "Acheter une voiture.",
          "C": "Prendre des cours supplémentaires et repasser l'examen.",
          "D": "Repasser l'examen demain."
        },
        "correctAnswer": "C"
      },
      {
        "id": 15,
        "level": "B1",
        "audioText": "Le magasin vous informe qu'à compter du mois prochain, les sacs en plastique ne seront plus distribués aux caisses. Des sacs réutilisables seront en vente au prix d'un dollar.",
        "question": "Qu'est-ce qui change le mois prochain ?",
        "options": {
          "A": "Le magasin ferme plus tôt.",
          "B": "Les sacs en plastique ne seront plus distribués.",
          "C": "Les prix augmentent.",
          "D": "Les caisses deviennent automatiques."
        },
        "correctAnswer": "B"
      },
      {
        "id": 16,
        "level": "B1",
        "audioText": "Je suis bénévole dans un hôpital pour enfants deux fois par semaine. Je lis des histoires et je joue avec eux. Cette expérience m'a donné envie de devenir éducatrice spécialisée.",
        "question": "Quel est son projet ?",
        "options": {
          "A": "Devenir médecin.",
          "B": "Devenir éducatrice spécialisée.",
          "C": "Écrire des livres.",
          "D": "Ouvrir une garderie."
        },
        "correctAnswer": "B"
      },
      {
        "id": 17,
        "level": "B1",
        "audioText": "Le parc national propose cet hiver des randonnées guidées en raquettes. Les participants doivent avoir une bonne condition physique. L'équipement est prêté sur place, mais il faut réserver au moins trois jours à l'avance.",
        "question": "Que faut-il faire pour participer ?",
        "options": {
          "A": "Apporter ses propres raquettes.",
          "B": "Venir avec son propre guide.",
          "C": "Payer en espèces sur place.",
          "D": "Réserver au moins trois jours à l'avance."
        },
        "correctAnswer": "D"
      },
      {
        "id": 18,
        "level": "B1",
        "audioText": "Une nouvelle application permet de réserver un créneau pour faire ses courses au supermarché afin d'éviter les files d'attente. Pour le moment, le service n'est disponible que dans trois magasins de la région.",
        "question": "Quelle est la limite de ce service ?",
        "options": {
          "A": "Il est payant.",
          "B": "Il ne fonctionne pas le week-end.",
          "C": "Il n'est disponible que dans trois magasins.",
          "D": "Il est réservé aux personnes âgées."
        },
        "correctAnswer": "C"
      },
      {
        "id": 19,
        "level": "B1",
        "audioText": "— Tu as aimé le spectacle hier soir ? — Les danseurs étaient incroyables, mais la salle était trop petite et on voyait mal depuis le fond.",
        "question": "Qu'est-ce qui a déplu à la deuxième personne ?",
        "options": {
          "A": "La salle trop petite.",
          "B": "Les danseurs.",
          "C": "La musique.",
          "D": "Le prix des billets."
        },
        "correctAnswer": "A"
      },
      {
        "id": 20,
        "level": "B2",
        "audioText": "De plus en plus d'universités proposent des cours entièrement en ligne. Si cette formule offre une grande flexibilité, les taux d'abandon y sont nettement plus élevés qu'en présentiel, faute d'encadrement et de contacts avec les autres étudiants.",
        "question": "Pourquoi les abandons sont-ils plus fréquents ?",
        "options": {
          "A": "Les cours sont trop chers.",
          "B": "Par manque d'encadrement et de contacts.",
          "C": "Les cours sont trop difficiles.",
          "D": "À cause de problèmes techniques."
        },
        "correctAnswer": "B"
      },
      {
        "id": 21,
        "level": "B2",
        "audioText": "La municipalité expérimente l'éclairage intelligent : les lampadaires baissent d'intensité lorsque la rue est vide et s'allument pleinement au passage d'un piéton ou d'un véhicule. Objectif : réduire la facture d'électricité sans compromettre la sécurité.",
        "question": "Quel est l'objectif de ce projet ?",
        "options": {
          "A": "Augmenter la luminosité des rues.",
          "B": "Supprimer certains lampadaires.",
          "C": "Réduire la facture sans compromettre la sécurité.",
          "D": "Lutter contre la criminalité."
        },
        "correctAnswer": "C"
      },
      {
        "id": 22,
        "level": "B2",
        "audioText": "J'ai quitté un poste bien payé dans la finance pour devenir ébéniste. Mes proches ont d'abord cru à une crise passagère. Trois ans plus tard, je gagne moins, mais je n'ai jamais été aussi épanoui.",
        "question": "Qu'apprend-on sur cette personne ?",
        "options": {
          "A": "Il regrette son choix.",
          "B": "Ses proches l'ont encouragé dès le départ.",
          "C": "Il souhaite retourner dans la finance.",
          "D": "Il gagne moins mais se sent plus épanoui."
        },
        "correctAnswer": "D"
      },
      {
        "id": 23,
        "level": "B2",
        "audioText": "Les bibliothèques publiques se réinventent : prêt d'instruments de musique, d'outils de bricolage ou même de jeux vidéo. Elles deviennent de véritables lieux de vie, bien au-delà du simple prêt de livres.",
        "question": "Que montre ce reportage ?",
        "options": {
          "A": "Les bibliothèques ferment.",
          "B": "Elles diversifient leurs services et deviennent des lieux de vie.",
          "C": "Elles ne prêtent plus de livres.",
          "D": "Elles deviennent payantes."
        },
        "correctAnswer": "B"
      },
      {
        "id": 24,
        "level": "B2",
        "audioText": "Face à la pénurie d'enseignants, certaines écoles recrutent des personnes sans formation pédagogique, issues d'autres métiers. Une solution d'urgence qui inquiète les syndicats, mais que certains directeurs jugent enrichissante pour les élèves.",
        "question": "Comment certains directeurs voient-ils cette solution ?",
        "options": {
          "A": "Comme enrichissante pour les élèves.",
          "B": "Comme dangereuse.",
          "C": "Comme illégale.",
          "D": "Comme trop coûteuse."
        },
        "correctAnswer": "A"
      },
      {
        "id": 25,
        "level": "B2",
        "audioText": "— On parle beaucoup de l'intelligence artificielle dans les écoles. Qu'en pensez-vous ? — Je crois qu'il est inutile de l'interdire : nos élèves l'utiliseront de toute façon. Mieux vaut leur apprendre à s'en servir de manière critique.",
        "question": "Quelle est l'opinion de la personne interrogée ?",
        "options": {
          "A": "Il faut l'interdire à l'école.",
          "B": "Il faut apprendre aux élèves à l'utiliser de façon critique.",
          "C": "Elle va remplacer les enseignants.",
          "D": "Elle est inutile pour les élèves."
        },
        "correctAnswer": "B"
      },
      {
        "id": 26,
        "level": "B2",
        "audioText": "Le prix des loyers a tellement augmenté que de jeunes professionnels choisissent de vivre en colocation bien après leurs études. Pour beaucoup, ce n'est plus un choix temporaire, mais un mode de vie durable.",
        "question": "Que constate-t-on ?",
        "options": {
          "A": "Les loyers ont baissé.",
          "B": "Les jeunes achètent davantage.",
          "C": "La colocation devient un mode de vie durable pour certains.",
          "D": "La colocation est réservée aux étudiants."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "audioText": "Les festivals de musique s'engagent pour l'environnement : gobelets réutilisables, navettes gratuites, compostage des déchets. Mais les organisateurs reconnaissent que le principal impact reste le déplacement des festivaliers eux-mêmes.",
        "question": "Quel est le principal impact environnemental, selon les organisateurs ?",
        "options": {
          "A": "Les gobelets jetables.",
          "B": "La nourriture servie.",
          "C": "L'électricité des scènes.",
          "D": "Le déplacement des festivaliers."
        },
        "correctAnswer": "D"
      },
      {
        "id": 28,
        "level": "B2",
        "audioText": "La pratique du sport en entreprise se développe. Les employeurs y voient un moyen de réduire l'absentéisme et d'améliorer la cohésion des équipes. Certains vont même jusqu'à aménager des salles de sport dans leurs locaux.",
        "question": "Pourquoi les employeurs encouragent-ils le sport ?",
        "options": {
          "A": "Pour réduire l'absentéisme et améliorer la cohésion.",
          "B": "Pour gagner des compétitions.",
          "C": "Pour remplacer les pauses.",
          "D": "Pour réduire les salaires."
        },
        "correctAnswer": "A"
      },
      {
        "id": 29,
        "level": "B2",
        "audioText": "Le nouveau quartier a été conçu pour qu'aucun habitant ne soit à plus de quinze minutes à pied des services essentiels : écoles, commerces, soins et espaces verts. Un modèle d'urbanisme qui séduit de nombreuses villes.",
        "question": "Quel est le principe de ce quartier ?",
        "options": {
          "A": "Chaque habitant possède une voiture.",
          "B": "Les services essentiels sont à moins de 15 minutes à pied.",
          "C": "Il n'y a aucun commerce.",
          "D": "Les écoles sont situées à l'extérieur."
        },
        "correctAnswer": "B"
      },
      {
        "id": 30,
        "level": "C1",
        "audioText": "Il serait réducteur d'attribuer le déclin de la lecture chez les jeunes aux seuls écrans. Les adolescents lisent peut-être moins de romans, mais ils n'ont jamais autant lu de textes, certes fragmentés, sur leurs téléphones. C'est donc moins la lecture qui recule qu'une certaine forme de lecture.",
        "question": "Quelle est la thèse de l'intervenant ?",
        "options": {
          "A": "Les jeunes ont cessé de lire.",
          "B": "Les écrans sont l'unique cause du déclin.",
          "C": "Les romans n'ont jamais été aussi lus.",
          "D": "C'est une certaine forme de lecture qui recule, pas la lecture elle-même."
        },
        "correctAnswer": "D"
      },
      {
        "id": 31,
        "level": "C1",
        "audioText": "Le chercheur souligne que la créativité ne surgit pas du néant : elle procède le plus souvent de la recombinaison inattendue d'éléments existants. D'où l'importance, pour les organisations, de favoriser la rencontre entre des disciplines et des profils variés.",
        "question": "Que recommande le chercheur ?",
        "options": {
          "A": "Isoler les personnes créatives.",
          "B": "Favoriser la rencontre de profils et de disciplines variés.",
          "C": "N'embaucher que des artistes.",
          "D": "Réduire la taille des équipes."
        },
        "correctAnswer": "B"
      },
      {
        "id": 32,
        "level": "C1",
        "audioText": "Si la mode éthique progresse, elle reste minoritaire. Le consommateur se dit prêt à payer plus pour un vêtement produit dans des conditions décentes, mais dans les faits, le prix demeure le critère d'achat déterminant.",
        "question": "Que constate l'intervenant ?",
        "options": {
          "A": "Malgré les intentions, le prix reste le critère déterminant.",
          "B": "La mode éthique est désormais majoritaire.",
          "C": "Les consommateurs paient volontiers plus cher.",
          "D": "La mode éthique est moins coûteuse."
        },
        "correctAnswer": "A"
      },
      {
        "id": 33,
        "level": "C1",
        "audioText": "La philosophe distingue la solitude, choisie et parfois féconde, de l'isolement, subi et douloureux. Selon elle, nos sociétés auraient tort de vouloir éradiquer toute solitude : c'est l'isolement qu'il faut combattre.",
        "question": "Quelle distinction la philosophe établit-elle ?",
        "options": {
          "A": "Solitude et isolement sont synonymes.",
          "B": "Il faut supprimer toute forme de solitude.",
          "C": "La solitude peut être choisie et féconde, l'isolement est subi.",
          "D": "L'isolement est toujours volontaire."
        },
        "correctAnswer": "C"
      },
      {
        "id": 34,
        "level": "C1",
        "audioText": "Le recours massif aux évaluations en ligne — notes, étoiles, commentaires — a modifié notre rapport à la confiance. Nous accordons désormais plus de crédit à l'avis d'inconnus agrégés qu'à celui d'un professionnel, au risque d'oublier que ces systèmes peuvent être manipulés.",
        "question": "Quel risque l'intervenant souligne-t-il ?",
        "options": {
          "A": "Les professionnels sont devenus moins honnêtes.",
          "B": "Oublier que ces systèmes peuvent être manipulés.",
          "C": "Les évaluations en ligne vont disparaître.",
          "D": "Les avis d'inconnus sont toujours fiables."
        },
        "correctAnswer": "B"
      },
      {
        "id": 35,
        "level": "C1",
        "audioText": "L'architecte défend la réhabilitation des bâtiments anciens plutôt que leur démolition. Au-delà de la valeur patrimoniale, l'argument est écologique : la construction d'un bâtiment neuf génère des émissions considérables, que la rénovation permet en grande partie d'éviter.",
        "question": "Quel est l'argument principal de l'architecte ?",
        "options": {
          "A": "Il est uniquement patrimonial.",
          "B": "Il est économique : la rénovation coûte moins cher.",
          "C": "Il est esthétique : les bâtiments anciens sont plus beaux.",
          "D": "Il est écologique : la rénovation évite d'importantes émissions."
        },
        "correctAnswer": "D"
      },
      {
        "id": 36,
        "level": "C2",
        "audioText": "On présente volontiers la lenteur comme un luxe, voire comme une résistance à l'accélération généralisée. Mais à trop l'ériger en art de vivre, on risque d'oublier qu'elle est, pour beaucoup, non pas un choix, mais une contrainte imposée par la précarité.",
        "question": "Quelle mise en garde l'intervenant formule-t-il ?",
        "options": {
          "A": "La lenteur est toujours un choix.",
          "B": "Pour beaucoup, la lenteur est une contrainte liée à la précarité.",
          "C": "Il faut accélérer le rythme de vie.",
          "D": "La lenteur est un luxe accessible à tous."
        },
        "correctAnswer": "B"
      },
      {
        "id": 37,
        "level": "C2",
        "audioText": "La langue n'est pas un simple vêtement de la pensée, que l'on pourrait changer sans altérer ce qu'il recouvre. Elle en est la matière même : penser dans une autre langue, c'est déjà, dans une certaine mesure, penser autrement.",
        "question": "Quelle est la thèse défendue ?",
        "options": {
          "A": "Changer de langue, c'est en partie penser autrement.",
          "B": "La langue est un simple outil interchangeable.",
          "C": "La pensée existe indépendamment de la langue.",
          "D": "Toutes les langues expriment les mêmes idées."
        },
        "correctAnswer": "A"
      },
      {
        "id": 38,
        "level": "C2",
        "audioText": "Le culte de la performance, désormais étendu au sommeil, aux loisirs et jusqu'aux relations, transforme chaque instant de l'existence en occasion d'optimisation. Ce qui se présente comme un souci de soi pourrait bien n'être qu'une forme plus intime de soumission aux normes productives.",
        "question": "Que pense l'intervenant de cette quête d'optimisation ?",
        "options": {
          "A": "Elle témoigne d'un authentique souci de soi.",
          "B": "Elle améliore nécessairement la qualité de vie.",
          "C": "Elle pourrait être une forme intime de soumission aux normes productives.",
          "D": "Elle ne concerne que la vie professionnelle."
        },
        "correctAnswer": "C"
      },
      {
        "id": 39,
        "level": "C2",
        "audioText": "Toute archive est le produit d'une sélection : ce qui a été conservé l'a été parce que quelqu'un, à un moment donné, l'a jugé digne de l'être. L'historien doit donc interroger non seulement ce que disent les documents, mais aussi les silences que révèlent leurs lacunes.",
        "question": "Que doit faire l'historien, selon l'intervenant ?",
        "options": {
          "A": "Se fier entièrement aux archives.",
          "B": "Écarter les documents incomplets.",
          "C": "Tout conserver sans sélection.",
          "D": "Interroger aussi les silences révélés par les lacunes."
        },
        "correctAnswer": "D"
      }
    ],
    "ce": [
      {
        "id": 1,
        "level": "A1",
        "text": "PHARMACIE\nOuvert du lundi au samedi : 9 h – 20 h\nDimanche : 10 h – 16 h",
        "question": "À quelle heure la pharmacie ferme-t-elle le dimanche ?",
        "options": {
          "A": "À 20 h.",
          "B": "À 16 h.",
          "C": "À 10 h.",
          "D": "À 18 h."
        },
        "correctAnswer": "B"
      },
      {
        "id": 2,
        "level": "A1",
        "text": "Maman, je suis chez Karim pour faire nos devoirs. Je rentre pour le souper. Yanis",
        "question": "Où est Yanis ?",
        "options": {
          "A": "Chez Karim.",
          "B": "À l'école.",
          "C": "Au parc.",
          "D": "À la bibliothèque."
        },
        "correctAnswer": "A"
      },
      {
        "id": 3,
        "level": "A1",
        "text": "À vendre : vélo rouge pour enfant, très bon état. 60 $. Contactez Marc.",
        "question": "Qu'est-ce qui est à vendre ?",
        "options": {
          "A": "Une voiture.",
          "B": "Une table.",
          "C": "Un vélo pour enfant.",
          "D": "Un ordinateur."
        },
        "correctAnswer": "C"
      },
      {
        "id": 4,
        "level": "A1",
        "text": "Silence, s'il vous plaît : examen en cours.",
        "question": "Que faut-il faire ?",
        "options": {
          "A": "Courir.",
          "B": "Parler fort.",
          "C": "Entrer.",
          "D": "Faire silence."
        },
        "correctAnswer": "D"
      },
      {
        "id": 5,
        "level": "A2",
        "text": "Chers clients, notre magasin déménage ! À partir du 3 mai, retrouvez-nous au 250, boulevard Laurier, à côté de la banque. Même équipe, mêmes produits, plus d'espace !",
        "question": "Qu'est-ce qui change ?",
        "options": {
          "A": "L'adresse du magasin.",
          "B": "Les produits.",
          "C": "L'équipe.",
          "D": "Les prix."
        },
        "correctAnswer": "A"
      },
      {
        "id": 6,
        "level": "A2",
        "text": "Bonjour Madame Tremblay,\nMon fils Adam est malade et ne pourra pas venir à l'école aujourd'hui ni demain. Pourriez-vous me transmettre ses devoirs ? Merci.\nMme Saïdi",
        "question": "Que demande Mme Saïdi ?",
        "options": {
          "A": "Un rendez-vous avec la directrice.",
          "B": "Un changement de classe.",
          "C": "Les devoirs pour son fils.",
          "D": "Un bulletin de notes."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "text": "Bienvenue à l'hôtel Belle-Vue ! Le petit-déjeuner est servi de 7 h à 10 h au rez-de-chaussée. Le wifi est gratuit : demandez le code à la réception.",
        "question": "Où le petit-déjeuner est-il servi ?",
        "options": {
          "A": "Dans la chambre.",
          "B": "Au rez-de-chaussée.",
          "C": "Au dernier étage.",
          "D": "À la réception."
        },
        "correctAnswer": "B"
      },
      {
        "id": 8,
        "level": "A2",
        "text": "Club de lecture : nous lisons un roman par mois et nous nous retrouvons le dernier jeudi du mois pour en discuter autour d'un café. Nouveaux membres bienvenus !",
        "question": "Quand les membres se retrouvent-ils ?",
        "options": {
          "A": "Chaque jeudi.",
          "B": "Le premier jeudi du mois.",
          "C": "Chaque samedi.",
          "D": "Le dernier jeudi du mois."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "text": "Salut Inès,\nJe ne peux pas venir te chercher à l'aéroport demain : ma voiture est au garage. Prends la navette 747, elle va directement au centre-ville. Je t'attendrai à l'arrêt.\nBisous, Clara",
        "question": "Comment Inès doit-elle aller au centre-ville ?",
        "options": {
          "A": "En taxi.",
          "B": "Avec la voiture de Clara.",
          "C": "En navette 747.",
          "D": "À pied."
        },
        "correctAnswer": "C"
      },
      {
        "id": 10,
        "level": "A2",
        "text": "Grande vente de livres usagés à la bibliothèque samedi, de 10 h à 15 h. Tous les livres à 1 $. L'argent servira à acheter de nouveaux livres pour enfants.",
        "question": "À quoi servira l'argent récolté ?",
        "options": {
          "A": "À acheter de nouveaux livres pour enfants.",
          "B": "À réparer la bibliothèque.",
          "C": "À payer les employés.",
          "D": "À organiser une fête."
        },
        "correctAnswer": "A"
      },
      {
        "id": 11,
        "level": "B1",
        "text": "Objet : Votre abonnement\nMadame, Monsieur,\nNous vous informons que votre abonnement au magazine arrivera à échéance le 30 juin. Pour continuer à le recevoir, renouvelez-le avant cette date et profitez de 20 % de réduction. Sans renouvellement, vos envois seront interrompus.",
        "question": "Que se passe-t-il sans renouvellement ?",
        "options": {
          "A": "L'abonnement est prolongé automatiquement.",
          "B": "Les envois s'arrêtent.",
          "C": "Une amende est appliquée.",
          "D": "Le prix augmente."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "text": "Le centre d'aide aux nouveaux arrivants offre gratuitement un accompagnement personnalisé : recherche de logement, rédaction de CV, inscription des enfants à l'école. Les rencontres se font sur rendez-vous, en français, en anglais ou en arabe.",
        "question": "Comment peut-on rencontrer un conseiller ?",
        "options": {
          "A": "Sans rendez-vous.",
          "B": "Uniquement en ligne.",
          "C": "Le week-end seulement.",
          "D": "Sur rendez-vous."
        },
        "correctAnswer": "D"
      },
      {
        "id": 13,
        "level": "B1",
        "text": "Hier, j'ai enfin fait ma première sortie en kayak sur le fleuve. Le guide nous a expliqué les consignes de sécurité pendant une heure, ce qui m'a paru long, mais une fois sur l'eau, j'ai compris pourquoi : le courant était beaucoup plus fort que prévu !",
        "question": "Qu'a compris l'auteur une fois sur l'eau ?",
        "options": {
          "A": "Pourquoi les consignes de sécurité étaient importantes.",
          "B": "Que le kayak est très facile.",
          "C": "Que le guide était inutile.",
          "D": "Qu'il valait mieux rester sur la rive."
        },
        "correctAnswer": "A"
      },
      {
        "id": 14,
        "level": "B1",
        "text": "Règlement du concours photo : chaque participant peut envoyer au maximum trois photos sur le thème « L'hiver en ville ». Les photos doivent être originales et n'avoir jamais été publiées. Date limite : 15 février.",
        "question": "Quelle condition faut-il respecter ?",
        "options": {
          "A": "Envoyer au moins cinq photos.",
          "B": "Choisir son propre thème.",
          "C": "Envoyer des photos originales et jamais publiées.",
          "D": "Envoyer les photos après le 15 février."
        },
        "correctAnswer": "C"
      },
      {
        "id": 15,
        "level": "B1",
        "text": "Bonjour Monsieur,\nJe vous écris au sujet de votre annonce pour le poste de réceptionniste. J'ai deux ans d'expérience dans un hôtel et je parle couramment français, anglais et espagnol. Je suis disponible immédiatement. Vous trouverez mon CV en pièce jointe.\nNadia Larbi",
        "question": "Pourquoi Nadia écrit-elle ?",
        "options": {
          "A": "Pour réserver une chambre.",
          "B": "Pour poser sa candidature.",
          "C": "Pour se plaindre.",
          "D": "Pour démissionner."
        },
        "correctAnswer": "B"
      },
      {
        "id": 16,
        "level": "B1",
        "text": "Nouveauté au parc : une patinoire réfrigérée permettra de patiner de novembre à mars, même lorsque les températures sont douces. L'accès est gratuit, et la location de patins coûte 5 $.",
        "question": "Qu'apporte la patinoire réfrigérée ?",
        "options": {
          "A": "La possibilité de patiner même quand il fait doux.",
          "B": "Un accès devenu payant.",
          "C": "Des cours de patinage gratuits.",
          "D": "La location gratuite de patins."
        },
        "correctAnswer": "A"
      },
      {
        "id": 17,
        "level": "B1",
        "text": "Une enquête révèle que les Canadiens passent en moyenne 45 minutes par jour dans les transports pour aller au travail. Ceux qui marchent ou font du vélo se disent pourtant plus satisfaits de leur trajet que les automobilistes.",
        "question": "Qui est le plus satisfait de son trajet ?",
        "options": {
          "A": "Les automobilistes.",
          "B": "Les usagers de l'autobus.",
          "C": "Les passagers du train.",
          "D": "Ceux qui marchent ou font du vélo."
        },
        "correctAnswer": "D"
      },
      {
        "id": 18,
        "level": "B1",
        "text": "Chers membres,\nL'assemblée générale annuelle de notre association aura lieu le 20 octobre à 19 h. Au programme : bilan de l'année, élection du nouveau conseil et projets futurs. Votre présence est importante, car le quorum doit être atteint pour que les votes soient valides.",
        "question": "Pourquoi la présence des membres est-elle importante ?",
        "options": {
          "A": "Pour partager un repas.",
          "B": "Pour payer la cotisation annuelle.",
          "C": "Pour que le quorum soit atteint et les votes valides.",
          "D": "Pour recevoir un cadeau."
        },
        "correctAnswer": "C"
      },
      {
        "id": 19,
        "level": "B1",
        "text": "Le jardin communautaire recherche des volontaires pour l'entretien estival. En échange de deux heures de travail par semaine, chaque volontaire pourra récolter une partie des légumes.",
        "question": "Que reçoivent les volontaires ?",
        "options": {
          "A": "Un salaire.",
          "B": "Une partie des légumes.",
          "C": "Un diplôme.",
          "D": "Des graines."
        },
        "correctAnswer": "B"
      },
      {
        "id": 20,
        "level": "B2",
        "text": "Les jeunes diplômés sont nombreux à privilégier l'équilibre entre vie professionnelle et vie personnelle plutôt qu'un salaire élevé. Les employeurs qui l'ont compris misent sur des horaires flexibles et le télétravail pour attirer les talents.",
        "question": "Que privilégient les jeunes diplômés ?",
        "options": {
          "A": "L'équilibre entre vie professionnelle et vie personnelle.",
          "B": "Un salaire élevé.",
          "C": "La sécurité de l'emploi.",
          "D": "Les voyages d'affaires."
        },
        "correctAnswer": "A"
      },
      {
        "id": 21,
        "level": "B2",
        "text": "Pour lutter contre la solitude des aînés, un programme jumelle des étudiants avec des personnes âgées vivant seules. En échange d'un loyer réduit, l'étudiant partage quelques moments par semaine avec son hôte : repas, discussions, petites courses.",
        "question": "Que reçoit l'étudiant en échange ?",
        "options": {
          "A": "Un salaire.",
          "B": "Un loyer réduit.",
          "C": "Des cours gratuits.",
          "D": "Une voiture."
        },
        "correctAnswer": "B"
      },
      {
        "id": 22,
        "level": "B2",
        "text": "La restauration rapide tente d'améliorer son image en proposant des menus plus équilibrés. Toutefois, les nutritionnistes notent que ces options restent marginales dans les ventes : les clients continuent de choisir les produits traditionnels.",
        "question": "Que constatent les nutritionnistes ?",
        "options": {
          "A": "Les clients mangent beaucoup mieux.",
          "B": "Les restaurants ferment.",
          "C": "Les prix baissent fortement.",
          "D": "Les options équilibrées se vendent peu."
        },
        "correctAnswer": "D"
      },
      {
        "id": 23,
        "level": "B2",
        "text": "De nombreux parents s'interrogent sur l'âge auquel donner un téléphone intelligent à leur enfant. Les spécialistes conseillent moins de fixer un âge précis que d'accompagner progressivement l'enfant dans ses usages, en établissant des règles claires.",
        "question": "Que conseillent les spécialistes ?",
        "options": {
          "A": "Fixer un âge précis.",
          "B": "Interdire le téléphone avant 18 ans.",
          "C": "Accompagner progressivement l'enfant avec des règles claires.",
          "D": "Laisser l'enfant totalement libre."
        },
        "correctAnswer": "C"
      },
      {
        "id": 24,
        "level": "B2",
        "text": "Les tiers-lieux — espaces partagés qui ne sont ni le domicile ni le bureau — se multiplient dans les petites villes. Ils accueillent travailleurs autonomes, associations et habitants, et contribuent à recréer du lien social là où les services publics ont parfois disparu.",
        "question": "Quel rôle jouent les tiers-lieux ?",
        "options": {
          "A": "Ils remplacent les écoles.",
          "B": "Ils recréent du lien social.",
          "C": "Ils hébergent des touristes.",
          "D": "Ils vendent des produits locaux."
        },
        "correctAnswer": "B"
      },
      {
        "id": 25,
        "level": "B2",
        "text": "Le retour des trains de nuit en Europe témoigne d'un changement d'attitude : de plus en plus de voyageurs acceptent un trajet plus long pour réduire leur empreinte carbone, et redécouvrent au passage le plaisir du voyage lui-même.",
        "question": "Pourquoi les voyageurs choisissent-ils le train de nuit ?",
        "options": {
          "A": "Pour réduire leur empreinte carbone et profiter du voyage.",
          "B": "Parce qu'il est plus rapide que l'avion.",
          "C": "Parce qu'il est gratuit.",
          "D": "Parce que l'avion est interdit."
        },
        "correctAnswer": "A"
      },
      {
        "id": 26,
        "level": "B2",
        "text": "Les studios de jeux vidéo emploient de plus en plus de scénaristes issus de la littérature. Le jeu vidéo, longtemps considéré comme un simple divertissement, revendique désormais une ambition narrative comparable à celle du cinéma.",
        "question": "Qu'est-ce qui change dans le jeu vidéo ?",
        "options": {
          "A": "Les jeux deviennent plus courts.",
          "B": "Les écrivains délaissent les livres.",
          "C": "Le jeu vidéo affiche une ambition narrative accrue.",
          "D": "Le cinéma perd son public."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "text": "Plusieurs commerces réintroduisent la consigne sur les bouteilles en verre : le client paie quelques sous de plus à l'achat, puis récupère ce montant en rapportant la bouteille. Le système favorise le réemploi plutôt que le simple recyclage.",
        "question": "Quel est l'avantage de ce système ?",
        "options": {
          "A": "Il réduit le prix des boissons.",
          "B": "Il favorise le réemploi des bouteilles.",
          "C": "Il supprime le recyclage.",
          "D": "Il augmente les ventes."
        },
        "correctAnswer": "B"
      },
      {
        "id": 28,
        "level": "B2",
        "text": "Malgré la popularité des cours en ligne, l'apprentissage d'une langue gagne à être complété par des échanges réels. Les applications permettent d'acquérir du vocabulaire, mais seules les interactions authentiques développent l'aisance à l'oral.",
        "question": "Que dit le texte ?",
        "options": {
          "A": "Les applications suffisent pour parler couramment.",
          "B": "Le vocabulaire est secondaire.",
          "C": "Les cours en ligne sont inefficaces.",
          "D": "Les interactions réelles sont indispensables pour l'aisance orale."
        },
        "correctAnswer": "D"
      },
      {
        "id": 29,
        "level": "B2",
        "text": "L'engouement pour les animaux de compagnie a explosé ces dernières années. Revers de la médaille : les refuges constatent une hausse des abandons, de nombreux propriétaires ayant sous-estimé le temps et l'argent qu'exige un animal.",
        "question": "Pourquoi les abandons augmentent-ils ?",
        "options": {
          "A": "Les propriétaires ont sous-estimé le temps et l'argent nécessaires.",
          "B": "Les animaux tombent malades.",
          "C": "Les logements interdisent les animaux.",
          "D": "Les refuges manquent de place."
        },
        "correctAnswer": "A"
      },
      {
        "id": 30,
        "level": "C1",
        "text": "La gratuité des transports en commun, adoptée par plusieurs villes, n'a pas toujours produit l'effet escompté. Si la fréquentation augmente, les nouveaux usagers sont souvent d'anciens piétons ou cyclistes plutôt que des automobilistes, ce qui en limite le bénéfice environnemental.",
        "question": "Pourquoi le bénéfice environnemental est-il limité ?",
        "options": {
          "A": "Les autobus polluent davantage.",
          "B": "Les nouveaux usagers sont surtout d'anciens piétons et cyclistes.",
          "C": "La fréquentation diminue.",
          "D": "Les automobilistes ont massivement adopté l'autobus."
        },
        "correctAnswer": "B"
      },
      {
        "id": 31,
        "level": "C1",
        "text": "On célèbre volontiers l'entrepreneuriat comme voie d'émancipation. C'est passer sous silence la part de risque qu'il fait peser sur les individus : derrière quelques réussites spectaculaires, combien d'aventures se soldent par l'endettement et l'épuisement ?",
        "question": "Que souligne l'auteur au sujet de l'entrepreneuriat ?",
        "options": {
          "A": "Il garantit la réussite financière.",
          "B": "Il devrait être découragé.",
          "C": "Il fait peser un risque important sur les individus.",
          "D": "Il n'entraîne jamais d'endettement."
        },
        "correctAnswer": "C"
      },
      {
        "id": 32,
        "level": "C1",
        "text": "La généralisation des caisses libre-service illustre un phénomène plus large : le transfert vers le consommateur de tâches autrefois accomplies par des salariés. Présenté comme un gain d'autonomie, ce « travail du client » demeure pourtant invisible et non rémunéré.",
        "question": "Comment l'auteur qualifie-t-il le « travail du client » ?",
        "options": {
          "A": "Un travail invisible et non rémunéré.",
          "B": "Un pur gain d'autonomie.",
          "C": "Une source de nombreux emplois.",
          "D": "Un travail rémunéré par les commerces."
        },
        "correctAnswer": "A"
      },
      {
        "id": 33,
        "level": "C1",
        "text": "La multiplication des certifications professionnelles répond à une demande de reconnaissance des compétences. Elle risque cependant de produire l'effet inverse : à force de se multiplier, ces titres perdent en lisibilité, et les employeurs peinent à en évaluer la valeur réelle.",
        "question": "Quel effet pervers l'auteur signale-t-il ?",
        "options": {
          "A": "Les employeurs les valorisent davantage.",
          "B": "Elles deviennent gratuites.",
          "C": "Elles disparaissent du marché.",
          "D": "Leur multiplication les rend moins lisibles."
        },
        "correctAnswer": "D"
      },
      {
        "id": 34,
        "level": "C1",
        "text": "L'idée selon laquelle les réseaux sociaux enfermeraient chacun dans une bulle d'opinions conformes à ses convictions mérite d'être nuancée. Plusieurs études montrent que les utilisateurs y sont exposés à une diversité de points de vue supérieure à celle de leur entourage immédiat ; c'est plutôt la manière dont ils réagissent à ces contradictions qui pose problème.",
        "question": "Que soutient le texte ?",
        "options": {
          "A": "Les réseaux sociaux enferment chacun dans une bulle.",
          "B": "Les utilisateurs voient des opinions variées, mais leur réaction pose problème.",
          "C": "Les réseaux ne montrent que des avis identiques.",
          "D": "L'entourage offre plus de diversité que les réseaux."
        },
        "correctAnswer": "B"
      },
      {
        "id": 35,
        "level": "C1",
        "text": "Réduire l'apprentissage à l'acquisition de compétences mesurables revient à négliger ce qui, dans l'éducation, échappe à l'évaluation : la curiosité, le goût de l'effort, la capacité à s'émerveiller. Or ce sont peut-être ces dispositions qui conditionnent le plus durablement la réussite.",
        "question": "Quelle idée l'auteur défend-il ?",
        "options": {
          "A": "Seules les compétences mesurables comptent.",
          "B": "L'évaluation doit être supprimée.",
          "C": "Des dispositions non mesurables, comme la curiosité, sont essentielles.",
          "D": "L'émerveillement nuit à la réussite."
        },
        "correctAnswer": "C"
      },
      {
        "id": 36,
        "level": "C2",
        "text": "Le paradoxe du choix veut qu'au-delà d'un certain seuil, la multiplication des options, loin d'accroître notre liberté, engendre l'indécision et le regret : chaque choix effectué se double du fantôme de toutes les possibilités écartées.",
        "question": "En quoi consiste ce paradoxe ?",
        "options": {
          "A": "Trop d'options engendre l'indécision et le regret.",
          "B": "Plus d'options rend toujours plus libre.",
          "C": "Le regret disparaît quand on a le choix.",
          "D": "Il faudrait supprimer tout choix."
        },
        "correctAnswer": "A"
      },
      {
        "id": 37,
        "level": "C2",
        "text": "La tentation est grande de considérer la technique comme neutre, sa valeur dépendant uniquement de l'usage qu'on en fait. C'est négliger que tout outil porte en lui une certaine conception du monde et oriente, avant même tout usage, ce qu'il devient possible ou impensable de faire.",
        "question": "Quelle thèse l'auteur soutient-il ?",
        "options": {
          "A": "La technique est parfaitement neutre.",
          "B": "Tout outil oriente déjà ce qu'il est possible de faire.",
          "C": "Seul l'usage d'un outil compte.",
          "D": "La technique est toujours néfaste."
        },
        "correctAnswer": "B"
      },
      {
        "id": 38,
        "level": "C2",
        "text": "L'humour, souvent tenu pour une échappatoire, peut être une forme aiguë de lucidité : en déplaçant le regard, il révèle ce que le discours sérieux, prisonnier de ses conventions, s'interdit de voir.",
        "question": "Que pense l'auteur de l'humour ?",
        "options": {
          "A": "Il n'est qu'une échappatoire.",
          "B": "Il s'oppose à la lucidité.",
          "C": "Il doit être évité dans les débats sérieux.",
          "D": "Il peut révéler ce que le discours sérieux s'interdit de voir."
        },
        "correctAnswer": "D"
      },
      {
        "id": 39,
        "level": "C2",
        "text": "Prétendre conserver la nature intacte relève d'une illusion : il n'existe guère d'écosystème qui n'ait été façonné, d'une manière ou d'une autre, par l'activité humaine. L'enjeu n'est donc pas de sanctuariser une nature vierge introuvable, mais de repenser nos interactions avec des milieux déjà transformés.",
        "question": "Quel est l'enjeu, selon l'auteur ?",
        "options": {
          "A": "Sanctuariser une nature vierge.",
          "B": "Exploiter davantage les ressources.",
          "C": "Repenser nos interactions avec des milieux déjà transformés.",
          "D": "Ignorer l'influence humaine."
        },
        "correctAnswer": "C"
      }
    ],
    "ee": [
      {
        "id": 1,
        "title": "Tâche 1 — Message",
        "prompt": "Vous venez de commencer un nouveau travail ou une nouvelle formation. Écrivez un message à un membre de votre famille pour lui raconter vos premiers jours : vos collègues, vos tâches et vos impressions.",
        "minWords": 60,
        "maxWords": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Article",
        "prompt": "Votre ville a organisé un grand événement culturel (festival, salon, fête de quartier) auquel vous avez participé. Rédigez un article pour le journal local : présentez l'événement, racontez ce que vous avez vu et donnez votre avis.",
        "minWords": 120,
        "maxWords": 150
      },
      {
        "id": 3,
        "title": "Tâche 3 — Comparaison de deux documents",
        "prompt": "Faut-il rendre le bénévolat obligatoire pour les élèves du secondaire ? Lisez les deux documents ci-dessous. Partie 1 (40 à 60 mots) : présentez de manière synthétique les deux points de vue. Partie 2 (80 à 120 mots) : donnez votre opinion argumentée sur la question.",
        "minWords": 120,
        "maxWords": 180,
        "documents": [
          {
            "title": "Document 1 — « Apprendre à s'engager »",
            "text": "Rendre le bénévolat obligatoire à l'école, c'est permettre à tous les jeunes de découvrir l'engagement, y compris ceux qui n'y auraient jamais pensé. Ils développent ainsi le sens des responsabilités, rencontrent des personnes différentes et découvrent parfois une vocation professionnelle."
          },
          {
            "title": "Document 2 — « Un engagement ne s'impose pas »",
            "text": "Le bénévolat repose sur la liberté de donner de son temps. L'imposer, c'est risquer de le transformer en simple corvée, accomplie sans conviction. De plus, de nombreux élèves ont déjà un emploi ou des responsabilités familiales qui leur laissent peu de temps libre."
          }
        ]
      }
    ],
    "eo": [
      {
        "id": 1,
        "title": "Tâche 1 — Entretien dirigé",
        "prompt": "Parlez de votre ville ou de votre région d'origine : où elle se trouve, ce qu'on peut y faire, ses traditions et ce qui vous y attache le plus. (Sans préparation — 2 minutes)",
        "prepTimeSec": 0,
        "speakTimeSec": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Exercice en interaction",
        "prompt": "Vous souhaitez vous inscrire dans une école de langues. Vous appelez l'école pour vous renseigner (niveaux proposés, horaires, tarifs, nombre d'élèves par classe, modalités d'inscription). Posez vos questions à l'examinateur. (2 minutes de préparation — 3 min 30 d'interaction)",
        "prepTimeSec": 120,
        "speakTimeSec": 210
      },
      {
        "id": 3,
        "title": "Tâche 3 — Expression d'un point de vue",
        "prompt": "« Il vaut mieux vivre dans une petite ville que dans une grande métropole. » Qu'en pensez-vous ? Donnez votre opinion en l'appuyant sur des arguments et des exemples précis. (Sans préparation — 4 min 30)",
        "prepTimeSec": 0,
        "speakTimeSec": 270
      }
    ]
  },
  {
    "testId": "TCF_04",
    "title": "TCF Canada 4",
    "date": "2026-12-19",
    "difficulty": "renforcé",
    "co": [
      {
        "id": 1,
        "level": "A1",
        "audioText": "Bonjour, je m'appelle Nadia. Je ne suis pas professeure, je suis infirmière. Mon mari, lui, est professeur de mathématiques.",
        "question": "Quelle est la profession de Nadia ?",
        "options": {
          "A": "Professeure.",
          "B": "Infirmière.",
          "C": "Professeure de mathématiques.",
          "D": "Médecin."
        },
        "correctAnswer": "B"
      },
      {
        "id": 2,
        "level": "A1",
        "audioText": "Le rendez-vous était prévu à dix heures, mais il a été déplacé à onze heures et demie.",
        "question": "À quelle heure est le rendez-vous maintenant ?",
        "options": {
          "A": "À 10 h.",
          "B": "À 10 h 30.",
          "C": "À 11 h.",
          "D": "À 11 h 30."
        },
        "correctAnswer": "D"
      },
      {
        "id": 3,
        "level": "A1",
        "audioText": "— Vous voulez un café ou un thé ? — Ni l'un ni l'autre, merci. Un verre d'eau, s'il vous plaît.",
        "question": "Que veut la personne ?",
        "options": {
          "A": "Un café.",
          "B": "Un thé.",
          "C": "Un verre d'eau.",
          "D": "Un café et un thé."
        },
        "correctAnswer": "C"
      },
      {
        "id": 4,
        "level": "A1",
        "audioText": "Mon frère a vingt ans. Ma sœur a deux ans de plus que lui.",
        "question": "Quel âge a la sœur ?",
        "options": {
          "A": "22 ans.",
          "B": "18 ans.",
          "C": "20 ans.",
          "D": "2 ans."
        },
        "correctAnswer": "A"
      },
      {
        "id": 5,
        "level": "A2",
        "audioText": "Bonjour, c'est Karim. Finalement, je ne viendrai pas au restaurant samedi : mon train arrive trop tard. Mais on peut se voir dimanche midi, si tu veux.",
        "question": "Que propose Karim ?",
        "options": {
          "A": "De se voir dimanche midi.",
          "B": "D'aller au restaurant samedi.",
          "C": "De prendre le train ensemble.",
          "D": "D'annuler définitivement."
        },
        "correctAnswer": "A"
      },
      {
        "id": 6,
        "level": "A2",
        "audioText": "Le musée est gratuit pour les enfants de moins de douze ans et pour les étudiants. Les adultes paient quinze dollars, mais seulement dix dollars le mercredi.",
        "question": "Combien paie un adulte le mercredi ?",
        "options": {
          "A": "15 $.",
          "B": "Rien.",
          "C": "12 $.",
          "D": "10 $."
        },
        "correctAnswer": "D"
      },
      {
        "id": 7,
        "level": "A2",
        "audioText": "J'ai cherché un appartement pendant trois mois. J'en ai visité une dizaine. J'ai enfin signé le bail hier, et je déménage dans deux semaines.",
        "question": "Quand la personne va-t-elle déménager ?",
        "options": {
          "A": "Hier.",
          "B": "Dans trois mois.",
          "C": "Dans deux semaines.",
          "D": "Dans dix jours."
        },
        "correctAnswer": "C"
      },
      {
        "id": 8,
        "level": "A2",
        "audioText": "Attention : en raison de la neige, les cours du matin sont annulés. Les cours de l'après-midi sont maintenus.",
        "question": "Qu'est-ce qui est vrai ?",
        "options": {
          "A": "Tous les cours sont annulés.",
          "B": "Les cours de l'après-midi sont annulés.",
          "C": "L'école est fermée toute la journée.",
          "D": "Seuls les cours du matin sont annulés."
        },
        "correctAnswer": "D"
      },
      {
        "id": 9,
        "level": "A2",
        "audioText": "— Tu as aimé le film ? — L'histoire ne m'a pas vraiment plu, mais les acteurs étaient excellents.",
        "question": "Qu'est-ce que la personne a apprécié ?",
        "options": {
          "A": "Les acteurs.",
          "B": "L'histoire.",
          "C": "Rien du tout.",
          "D": "Tout le film."
        },
        "correctAnswer": "A"
      },
      {
        "id": 10,
        "level": "A2",
        "audioText": "Pour obtenir votre carte de bibliothèque, il faut une pièce d'identité et une preuve d'adresse de moins de trois mois, par exemple une facture d'électricité.",
        "question": "Quel document peut servir de preuve d'adresse ?",
        "options": {
          "A": "Un passeport.",
          "B": "Une carte d'étudiant.",
          "C": "Un relevé de notes.",
          "D": "Une facture d'électricité récente."
        },
        "correctAnswer": "D"
      },
      {
        "id": 11,
        "level": "B1",
        "audioText": "Je travaille dans un centre d'appels depuis deux ans. Au début, ce qui me plaisait, c'était le salaire. Aujourd'hui, c'est surtout l'équipe qui me retient, car les horaires sont devenus difficiles.",
        "question": "Pourquoi la personne reste-t-elle aujourd'hui dans ce travail ?",
        "options": {
          "A": "Pour le salaire.",
          "B": "Pour les horaires.",
          "C": "Pour son équipe.",
          "D": "Pour une promotion."
        },
        "correctAnswer": "C"
      },
      {
        "id": 12,
        "level": "B1",
        "audioText": "Mesdames et messieurs, le spectacle de ce soir commencera avec trente minutes de retard en raison d'un problème technique. Les spectateurs qui le souhaitent peuvent échanger leur billet contre une autre date, sans frais.",
        "question": "Que peuvent faire les spectateurs ?",
        "options": {
          "A": "Être remboursés immédiatement.",
          "B": "Changer de date sans payer.",
          "C": "Entrer plus tôt.",
          "D": "Obtenir une boisson gratuite."
        },
        "correctAnswer": "B"
      },
      {
        "id": 13,
        "level": "B1",
        "audioText": "Contrairement à ce que pensent beaucoup de parents, les jeux vidéo ne sont pas forcément mauvais pour les enfants. Tout dépend du temps passé devant l'écran et du type de jeu.",
        "question": "Quelle idée est exprimée ?",
        "options": {
          "A": "Les jeux vidéo sont dangereux.",
          "B": "Les jeux vidéo sont toujours bénéfiques.",
          "C": "L'effet dépend du temps de jeu et du type de jeu.",
          "D": "Les parents doivent interdire les jeux."
        },
        "correctAnswer": "C"
      },
      {
        "id": 14,
        "level": "B1",
        "audioText": "Je pensais que l'hiver serait le plus difficile au Canada. En fait, c'est la solitude des premiers mois qui m'a le plus pesé. Heureusement, mes collègues m'ont vite intégrée.",
        "question": "Qu'est-ce qui a été le plus difficile pour elle ?",
        "options": {
          "A": "La solitude des premiers mois.",
          "B": "L'hiver.",
          "C": "Ses collègues.",
          "D": "La langue."
        },
        "correctAnswer": "A"
      },
      {
        "id": 15,
        "level": "B1",
        "audioText": "Notre magasin rembourse tout article retourné dans les trente jours, à condition qu'il soit accompagné du reçu. Sans reçu, nous offrons seulement un crédit en magasin.",
        "question": "Qu'obtient un client qui n'a pas de reçu ?",
        "options": {
          "A": "Un remboursement.",
          "B": "Rien du tout.",
          "C": "Un crédit en magasin.",
          "D": "Un nouvel article."
        },
        "correctAnswer": "C"
      },
      {
        "id": 16,
        "level": "B1",
        "audioText": "La réunion de demain est maintenue, mais elle aura lieu en visioconférence et non dans la salle habituelle, car les travaux de rénovation ont pris du retard.",
        "question": "Qu'est-ce qui change pour la réunion ?",
        "options": {
          "A": "Elle aura lieu à distance.",
          "B": "Elle est annulée.",
          "C": "Elle est reportée.",
          "D": "Elle change d'heure."
        },
        "correctAnswer": "A"
      },
      {
        "id": 17,
        "level": "B1",
        "audioText": "Le médecin m'a dit que mon mal de dos venait moins du sport que de ma position au bureau. Il m'a conseillé de changer de chaise plutôt que d'arrêter la course à pied.",
        "question": "Selon le médecin, d'où vient le problème ?",
        "options": {
          "A": "De la course à pied.",
          "B": "Du manque de sport.",
          "C": "D'une chute.",
          "D": "De sa position au bureau."
        },
        "correctAnswer": "D"
      },
      {
        "id": 18,
        "level": "B1",
        "audioText": "Cette année, le festival a attiré moins de visiteurs que l'an dernier, mais les organisateurs sont satisfaits : les recettes ont augmenté grâce aux ateliers payants.",
        "question": "Pourquoi les organisateurs sont-ils satisfaits ?",
        "options": {
          "A": "Les recettes ont augmenté.",
          "B": "Le nombre de visiteurs a augmenté.",
          "C": "Le festival était gratuit.",
          "D": "Les ateliers ont été supprimés."
        },
        "correctAnswer": "A"
      },
      {
        "id": 19,
        "level": "B1",
        "audioText": "— Tu vas accepter ce poste à Calgary ? — J'hésite. Le salaire est meilleur, c'est vrai, mais je devrais laisser ma famille, et ça, je ne suis pas sûre d'en être capable.",
        "question": "Qu'est-ce qui fait hésiter la personne ?",
        "options": {
          "A": "Le salaire trop bas.",
          "B": "Le climat de Calgary.",
          "C": "Devoir s'éloigner de sa famille.",
          "D": "Le type de poste."
        },
        "correctAnswer": "C"
      },
      {
        "id": 20,
        "level": "B2",
        "audioText": "On présente souvent le télétravail comme une solution idéale pour les parents. Pourtant, plusieurs mères interrogées expliquent qu'elles ont l'impression de travailler deux fois : au bureau virtuel et à la maison, sans réelle coupure.",
        "question": "Que révèlent ces témoignages ?",
        "options": {
          "A": "Le télétravail facilite la vie de toutes les mères.",
          "B": "Le télétravail réduit le temps de travail.",
          "C": "Les mères préfèrent travailler au bureau.",
          "D": "Certaines mères vivent le télétravail comme une double charge."
        },
        "correctAnswer": "D"
      },
      {
        "id": 21,
        "level": "B2",
        "audioText": "Si les ventes de voitures électriques progressent, leur prix reste un frein majeur. Les experts estiment que l'écart avec les voitures à essence se réduira, mais pas avant plusieurs années, à moins d'une aide publique plus généreuse.",
        "question": "Selon les experts, comment l'écart de prix pourrait-il se réduire plus vite ?",
        "options": {
          "A": "Grâce à une aide publique plus importante.",
          "B": "Grâce à la baisse du prix de l'essence.",
          "C": "En réduisant la production.",
          "D": "En interdisant les voitures à essence."
        },
        "correctAnswer": "A"
      },
      {
        "id": 22,
        "level": "B2",
        "audioText": "Le directeur n'a pas nié les difficultés financières de l'entreprise ; il a toutefois insisté sur le fait qu'aucun licenciement n'était prévu à court terme.",
        "question": "Qu'affirme le directeur ?",
        "options": {
          "A": "L'entreprise n'a aucun problème financier.",
          "B": "Des licenciements auront lieu bientôt.",
          "C": "Il n'y aura pas de licenciements dans l'immédiat.",
          "D": "L'entreprise va fermer."
        },
        "correctAnswer": "C"
      },
      {
        "id": 23,
        "level": "B2",
        "audioText": "Ce n'est pas tant le manque de logements que leur inadaptation qui pose problème : la ville compte beaucoup de grands appartements, alors que la demande porte surtout sur des petits logements abordables.",
        "question": "Quel est le vrai problème, selon l'intervenant ?",
        "options": {
          "A": "Le nombre total de logements est insuffisant.",
          "B": "Les loyers sont trop bas.",
          "C": "Les grands appartements sont trop rares.",
          "D": "L'offre de logements ne correspond pas à la demande."
        },
        "correctAnswer": "D"
      },
      {
        "id": 24,
        "level": "B2",
        "audioText": "Nous avions prévu d'ouvrir la nouvelle bibliothèque en septembre. Les travaux sont terminés, mais l'installation du système informatique prendra encore quelques semaines : l'ouverture est donc repoussée à la fin octobre.",
        "question": "Pourquoi l'ouverture est-elle repoussée ?",
        "options": {
          "A": "Les travaux ne sont pas finis.",
          "B": "L'installation informatique n'est pas terminée.",
          "C": "Le budget manque.",
          "D": "Le personnel n'est pas encore recruté."
        },
        "correctAnswer": "B"
      },
      {
        "id": 25,
        "level": "B2",
        "audioText": "L'auteur ne cache pas son admiration pour son personnage principal, mais il évite soigneusement d'en faire un héros : ses faiblesses et ses contradictions sont montrées sans complaisance.",
        "question": "Comment l'auteur présente-t-il son personnage ?",
        "options": {
          "A": "Avec admiration, mais sans cacher ses défauts.",
          "B": "Comme un héros sans défaut.",
          "C": "Avec mépris.",
          "D": "Avec indifférence."
        },
        "correctAnswer": "A"
      },
      {
        "id": 26,
        "level": "B2",
        "audioText": "Les participants à l'étude qui dormaient moins de six heures ne se disaient pas plus fatigués que les autres, mais leurs performances aux tests de mémoire étaient nettement inférieures.",
        "question": "Que montre l'étude ?",
        "options": {
          "A": "Les petits dormeurs se disaient très fatigués.",
          "B": "Le sommeil n'influence pas la mémoire.",
          "C": "Leur mémoire était moins bonne, sans qu'ils se sentent plus fatigués.",
          "D": "Ils réussissaient mieux les tests."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "audioText": "— Le projet de piste cyclable divise le quartier. — Divise, c'est beaucoup dire : la plupart des habitants y sont favorables ; ce sont surtout quelques commerçants qui s'inquiètent pour le stationnement.",
        "question": "Que pense la deuxième personne ?",
        "options": {
          "A": "L'opposition se limite à quelques commerçants.",
          "B": "Le quartier est profondément divisé.",
          "C": "Tous les habitants sont contre le projet.",
          "D": "Les commerçants sont tous favorables."
        },
        "correctAnswer": "A"
      },
      {
        "id": 28,
        "level": "B2",
        "audioText": "La plateforme a supprimé les commentaires sous ses vidéos destinées aux enfants. Officiellement, pour les protéger ; mais certains y voient surtout un moyen d'éviter de coûteuses opérations de modération.",
        "question": "Comment certains interprètent-ils cette décision ?",
        "options": {
          "A": "Comme une protection sincère des enfants.",
          "B": "Comme une obligation imposée par la loi.",
          "C": "Comme une réponse aux plaintes des parents.",
          "D": "Comme un moyen d'éviter des frais de modération."
        },
        "correctAnswer": "D"
      },
      {
        "id": 29,
        "level": "B2",
        "audioText": "Je ne regrette pas d'avoir changé de carrière, même si les débuts ont été durs financièrement. Si c'était à refaire, je me formerais simplement avant de démissionner, et non après.",
        "question": "Que ferait-elle différemment ?",
        "options": {
          "A": "Elle garderait son ancien métier.",
          "B": "Elle demanderait un prêt bancaire.",
          "C": "Elle se formerait avant de quitter son emploi.",
          "D": "Elle changerait de ville."
        },
        "correctAnswer": "C"
      },
      {
        "id": 30,
        "level": "C1",
        "audioText": "Que les algorithmes de recrutement reproduisent les biais de ceux qui les ont conçus n'a rien d'étonnant : ils apprennent à partir de décisions passées. Le paradoxe, c'est qu'on les présente précisément comme un remède à la subjectivité humaine.",
        "question": "Quel paradoxe est souligné ?",
        "options": {
          "A": "Les algorithmes sont par nature plus subjectifs que les humains.",
          "B": "Les algorithmes ne s'appuient pas sur le passé.",
          "C": "Les recruteurs refusent d'utiliser les algorithmes.",
          "D": "On présente comme objectifs des outils qui reproduisent des biais humains."
        },
        "correctAnswer": "D"
      },
      {
        "id": 31,
        "level": "C1",
        "audioText": "Loin de moi l'idée de nier l'utilité des réseaux sociaux pour les associations ; je constate simplement que la visibilité qu'ils offrent se traduit rarement par un engagement durable des bénévoles.",
        "question": "Quelle est la position de l'intervenante ?",
        "options": {
          "A": "La visibilité qu'ils offrent engage rarement les bénévoles durablement.",
          "B": "Les réseaux sociaux sont inutiles aux associations.",
          "C": "Les réseaux suffisent pour recruter des bénévoles.",
          "D": "Les associations devraient quitter les réseaux."
        },
        "correctAnswer": "A"
      },
      {
        "id": 32,
        "level": "C1",
        "audioText": "Le romancier refuse l'étiquette d'écrivain engagé. S'il aborde des sujets sociaux, dit-il, c'est parce qu'ils traversent la vie de ses personnages, non pour défendre une thèse.",
        "question": "Pourquoi le romancier traite-t-il de sujets sociaux ?",
        "options": {
          "A": "Pour défendre ses convictions politiques.",
          "B": "Pour répondre aux attentes des critiques.",
          "C": "À la demande de son éditeur.",
          "D": "Parce qu'ils font partie de la vie de ses personnages."
        },
        "correctAnswer": "D"
      },
      {
        "id": 33,
        "level": "C1",
        "audioText": "On aurait tort de conclure de la baisse du chômage que la situation des travailleurs s'améliore : une part croissante des emplois créés sont à temps partiel subi, ce qui masque une précarité persistante.",
        "question": "Que pense l'intervenant ?",
        "options": {
          "A": "La baisse du chômage prouve que tout va mieux.",
          "B": "La baisse du chômage cache une précarité persistante.",
          "C": "Les emplois à temps partiel sont choisis.",
          "D": "Le chômage augmente."
        },
        "correctAnswer": "B"
      },
      {
        "id": 34,
        "level": "C1",
        "audioText": "Le metteur en scène a pris le parti de transposer la pièce dans un décor contemporain. Pari risqué, mais réussi : loin de trahir le texte, cette modernisation en révèle l'étonnante actualité.",
        "question": "Quel est l'avis du critique ?",
        "options": {
          "A": "La modernisation trahit l'œuvre originale.",
          "B": "Le décor contemporain est raté.",
          "C": "Cette modernisation révèle l'actualité du texte.",
          "D": "La pièce aurait dû garder son décor d'origine."
        },
        "correctAnswer": "C"
      },
      {
        "id": 35,
        "level": "C1",
        "audioText": "Nombre d'entreprises affichent des engagements environnementaux ambitieux. Reste que, faute d'indicateurs vérifiables et d'échéances précises, ces promesses relèvent davantage de la communication que de la stratégie.",
        "question": "Que reproche l'intervenant à ces entreprises ?",
        "options": {
          "A": "L'absence totale d'engagements.",
          "B": "Des promesses sans indicateurs vérifiables ni échéances.",
          "C": "Des objectifs trop modestes.",
          "D": "Des contrôles trop stricts."
        },
        "correctAnswer": "B"
      },
      {
        "id": 36,
        "level": "C2",
        "audioText": "Il y a quelque ironie à voir ceux-là mêmes qui dénonçaient hier l'uniformisation culturelle s'enthousiasmer aujourd'hui pour des plateformes dont les algorithmes, sous couvert de personnalisation, tendent à homogénéiser les goûts.",
        "question": "Quelle ironie le locuteur relève-t-il ?",
        "options": {
          "A": "D'anciens critiques de l'uniformisation encensent des outils qui homogénéisent les goûts.",
          "B": "Les plateformes favorisent réellement la diversité.",
          "C": "La personnalisation est un échec commercial.",
          "D": "Les critiques ont changé d'avis sur la culture populaire."
        },
        "correctAnswer": "A"
      },
      {
        "id": 37,
        "level": "C2",
        "audioText": "Prétendre que l'histoire jugera, c'est confier à un tribunal imaginaire une tâche qui nous incombe : l'histoire ne juge pas ; ce sont les historiens, et avec eux les citoyens, qui interprètent, toujours depuis un présent situé.",
        "question": "Quelle idée est défendue ?",
        "options": {
          "A": "L'histoire finit toujours par rendre un jugement objectif.",
          "B": "Les historiens doivent s'abstenir d'interpréter.",
          "C": "Ce sont les hommes qui interprètent le passé, depuis leur propre époque.",
          "D": "Le présent n'influence pas l'interprétation du passé."
        },
        "correctAnswer": "C"
      },
      {
        "id": 38,
        "level": "C2",
        "audioText": "La gratuité, loin d'abolir la valeur, la déplace : ce qui ne se paie plus en argent se paie en attention, en temps ou en données — monnaies d'autant plus insidieuses qu'on ne les voit pas sortir de sa poche.",
        "question": "Que soutient le locuteur ?",
        "options": {
          "A": "La gratuité supprime toute forme de coût.",
          "B": "Les données personnelles n'ont pas de valeur.",
          "C": "Tous les services devraient être payants.",
          "D": "La gratuité déplace le coût vers des contreparties peu visibles."
        },
        "correctAnswer": "D"
      },
      {
        "id": 39,
        "level": "C2",
        "audioText": "Il ne s'agit pas d'opposer la raison à l'émotion, comme le veut une tradition tenace : les travaux récents suggèrent au contraire que, sans émotion, la décision rationnelle elle-même devient impossible.",
        "question": "Que suggèrent les travaux récents ?",
        "options": {
          "A": "La raison doit dominer l'émotion.",
          "B": "L'émotion est nécessaire à la décision rationnelle.",
          "C": "L'émotion empêche de bien décider.",
          "D": "Raison et émotion sont sans rapport."
        },
        "correctAnswer": "B"
      }
    ],
    "ce": [
      {
        "id": 1,
        "level": "A1",
        "text": "Cours de natation : lundi et jeudi, 17 h.\nAttention : le cours du jeudi est complet.",
        "question": "Quel jour reste-t-il des places ?",
        "options": {
          "A": "Le lundi.",
          "B": "Le jeudi.",
          "C": "Le lundi et le jeudi.",
          "D": "Aucun jour."
        },
        "correctAnswer": "A"
      },
      {
        "id": 2,
        "level": "A1",
        "text": "Paul, je ne rentre pas ce soir. Le dîner est dans le four. Ne m'attends pas. Lucie",
        "question": "Que dit Lucie ?",
        "options": {
          "A": "Elle prépare le dîner ce soir.",
          "B": "Elle ne rentre pas ce soir.",
          "C": "Elle attend Paul.",
          "D": "Le four est en panne."
        },
        "correctAnswer": "B"
      },
      {
        "id": 3,
        "level": "A1",
        "text": "Boulangerie ouverte tous les jours de 7 h à 19 h, sauf le mardi.",
        "question": "Quand la boulangerie est-elle fermée ?",
        "options": {
          "A": "Le dimanche.",
          "B": "Le lundi.",
          "C": "Le mardi.",
          "D": "Tous les soirs."
        },
        "correctAnswer": "C"
      },
      {
        "id": 4,
        "level": "A1",
        "text": "Prix : 1 café = 2 $ — 2 cafés = 3 $",
        "question": "Combien coûtent deux cafés ?",
        "options": {
          "A": "2 $.",
          "B": "4 $.",
          "C": "1 $.",
          "D": "3 $."
        },
        "correctAnswer": "D"
      },
      {
        "id": 5,
        "level": "A2",
        "text": "Salut Inès,\nLe cinéma de samedi est annulé : Marc est malade. On peut y aller dimanche, mais pas avant 16 h, car je travaille le matin. Dis-moi !\nLéo",
        "question": "Quand Léo est-il disponible dimanche ?",
        "options": {
          "A": "Le matin.",
          "B": "À partir de 16 h.",
          "C": "Toute la journée.",
          "D": "Avant midi."
        },
        "correctAnswer": "B"
      },
      {
        "id": 6,
        "level": "A2",
        "text": "Offre spéciale : pour l'achat d'un abonnement annuel au centre sportif, le premier mois est gratuit. Offre non valable pour les abonnements mensuels.",
        "question": "Qui profite du mois gratuit ?",
        "options": {
          "A": "Tous les clients.",
          "B": "Les clients qui prennent un abonnement mensuel.",
          "C": "Les clients qui prennent un abonnement annuel.",
          "D": "Seulement les nouveaux clients."
        },
        "correctAnswer": "C"
      },
      {
        "id": 7,
        "level": "A2",
        "text": "Chers parents,\nLes élèves doivent apporter un pique-nique jeudi. Le transport en autobus est gratuit, mais l'entrée au zoo coûte 8 $. Merci de remettre l'argent à l'enseignante avant mercredi.",
        "question": "Que doivent donner les parents avant mercredi ?",
        "options": {
          "A": "Le prix de l'autobus.",
          "B": "8 $ pour l'entrée au zoo.",
          "C": "Un pique-nique.",
          "D": "Une autorisation signée."
        },
        "correctAnswer": "B"
      },
      {
        "id": 8,
        "level": "A2",
        "text": "À vendre : canapé 3 places, bon état, 200 $. Je déménage le 30 : il doit être récupéré avant cette date. Pas de livraison.",
        "question": "Que doit faire l'acheteur ?",
        "options": {
          "A": "Venir chercher le canapé avant le 30.",
          "B": "Attendre la livraison.",
          "C": "Payer après le déménagement.",
          "D": "Réserver la livraison."
        },
        "correctAnswer": "A"
      },
      {
        "id": 9,
        "level": "A2",
        "text": "Hôtel Les Pins — Chambres à partir de 90 $ la nuit. Petit-déjeuner : 12 $ par personne (gratuit pour les enfants de moins de 6 ans). Stationnement gratuit.",
        "question": "Qu'est-ce qui est payant pour un adulte, en plus de la chambre ?",
        "options": {
          "A": "Le stationnement.",
          "B": "Rien.",
          "C": "L'accès à la piscine.",
          "D": "Le petit-déjeuner."
        },
        "correctAnswer": "D"
      },
      {
        "id": 10,
        "level": "A2",
        "text": "Bonjour Madame,\nVotre colis n'a pas pu être livré car vous étiez absente. Vous pourrez le récupérer au bureau de poste à partir de demain, 10 h, sur présentation d'une pièce d'identité.",
        "question": "Que doit faire la cliente ?",
        "options": {
          "A": "Attendre une nouvelle livraison.",
          "B": "Aller au bureau de poste dès aujourd'hui.",
          "C": "Récupérer le colis à partir de demain avec une pièce d'identité.",
          "D": "Rappeler le livreur."
        },
        "correctAnswer": "C"
      },
      {
        "id": 11,
        "level": "B1",
        "text": "Objet : Changement d'horaire\nÀ partir du 1er mars, le service de comptabilité sera ouvert au public uniquement le matin, de 8 h 30 à 12 h. L'après-midi sera réservé au traitement des dossiers. Pour toute question urgente l'après-midi, écrivez à compta@entreprise.ca.",
        "question": "Comment joindre le service un après-midi pour une urgence ?",
        "options": {
          "A": "Se présenter au bureau.",
          "B": "Envoyer un courriel.",
          "C": "Téléphoner.",
          "D": "Attendre le lendemain matin."
        },
        "correctAnswer": "B"
      },
      {
        "id": 12,
        "level": "B1",
        "text": "Bonjour,\nJ'avais réservé une table pour huit personnes samedi soir. Malheureusement, deux de mes invités ne pourront pas venir. Pourriez-vous modifier ma réservation ? Je maintiens l'heure prévue.\nMerci, Sami Hadj",
        "question": "Pour combien de personnes est la nouvelle réservation ?",
        "options": {
          "A": "8 personnes.",
          "B": "10 personnes.",
          "C": "6 personnes.",
          "D": "2 personnes."
        },
        "correctAnswer": "C"
      },
      {
        "id": 13,
        "level": "B1",
        "text": "Le centre sportif rappelle que le bonnet est obligatoire à la piscine. Les shorts de bain longs ne sont pas acceptés pour des raisons d'hygiène. Des maillots sont en vente à l'accueil.",
        "question": "Que peut faire une personne qui n'a qu'un short long ?",
        "options": {
          "A": "Nager avec son short.",
          "B": "Porter seulement un bonnet.",
          "C": "Louer un short à l'accueil.",
          "D": "Acheter un maillot à l'accueil."
        },
        "correctAnswer": "D"
      },
      {
        "id": 14,
        "level": "B1",
        "text": "Lors de mon stage, j'ai surtout appris à gérer les clients difficiles. Les tâches administratives, elles, ne m'ont pas beaucoup appris : je les connaissais déjà grâce à mon ancien emploi.",
        "question": "Qu'a surtout appris la personne pendant son stage ?",
        "options": {
          "A": "La gestion des clients difficiles.",
          "B": "Les tâches administratives.",
          "C": "L'utilisation d'un logiciel.",
          "D": "La comptabilité."
        },
        "correctAnswer": "A"
      },
      {
        "id": 15,
        "level": "B1",
        "text": "Avis aux résidents : la collecte des feuilles mortes aura lieu les trois derniers lundis d'octobre. Les feuilles doivent être placées dans des sacs en papier ; les sacs en plastique ne seront pas ramassés.",
        "question": "Qu'arrivera-t-il aux feuilles placées dans des sacs en plastique ?",
        "options": {
          "A": "Elles seront ramassées un autre jour.",
          "B": "Elles ne seront pas ramassées.",
          "C": "Elles seront ramassées le lundi.",
          "D": "Elles seront recyclées."
        },
        "correctAnswer": "B"
      },
      {
        "id": 16,
        "level": "B1",
        "text": "Bonjour Monsieur Tremblay,\nComme convenu, je vous envoie le devis pour la rénovation de votre cuisine. Le montant indiqué ne comprend pas l'achat des électroménagers, que vous avez souhaité choisir vous-même. Ce devis est valable un mois.",
        "question": "Qu'est-ce qui n'est pas inclus dans le devis ?",
        "options": {
          "A": "La main-d'œuvre.",
          "B": "Les matériaux.",
          "C": "Les électroménagers.",
          "D": "La livraison."
        },
        "correctAnswer": "C"
      },
      {
        "id": 17,
        "level": "B1",
        "text": "Nouveauté : la bibliothèque prête désormais des liseuses électroniques. Le prêt est limité à deux semaines et n'est pas renouvelable. Une caution de 50 $ est demandée ; elle est rendue au retour de l'appareil.",
        "question": "Que faut-il savoir sur la caution ?",
        "options": {
          "A": "Elle est gardée par la bibliothèque.",
          "B": "Elle est rendue au retour de l'appareil.",
          "C": "Elle coûte 2 $.",
          "D": "Elle est facultative."
        },
        "correctAnswer": "B"
      },
      {
        "id": 18,
        "level": "B1",
        "text": "Madame, Monsieur,\nJe suis très déçue de votre service. J'ai payé l'option « livraison express » pour recevoir mon colis avant l'anniversaire de ma fille, mais il est arrivé deux jours après. Je demande le remboursement des frais d'express, et non de la commande, que je garde.",
        "question": "Que demande la cliente ?",
        "options": {
          "A": "Le remboursement de toute la commande.",
          "B": "L'échange de l'article.",
          "C": "Un bon d'achat.",
          "D": "Le remboursement des seuls frais de livraison express."
        },
        "correctAnswer": "D"
      },
      {
        "id": 19,
        "level": "B1",
        "text": "Une enquête menée auprès de mille étudiants montre que 60 % d'entre eux révisent en écoutant de la musique. Mais seuls ceux qui écoutent de la musique sans paroles obtiennent d'aussi bons résultats que ceux qui travaillent dans le silence.",
        "question": "Que montre l'enquête ?",
        "options": {
          "A": "La musique sans paroles ne nuit pas aux résultats.",
          "B": "La musique améliore toujours les résultats.",
          "C": "La majorité des étudiants révise dans le silence.",
          "D": "Les paroles aident à mémoriser."
        },
        "correctAnswer": "A"
      },
      {
        "id": 20,
        "level": "B2",
        "text": "Si les applications de covoiturage ont séduit les jeunes urbains, elles peinent à s'implanter en région, là où elles seraient pourtant les plus utiles. Le faible nombre d'utilisateurs y crée un cercle vicieux : peu de trajets proposés, donc peu d'inscrits, donc peu de trajets.",
        "question": "Pourquoi le covoiturage peine-t-il à se développer en région ?",
        "options": {
          "A": "Les habitants refusent de partager leur voiture.",
          "B": "Le manque d'utilisateurs entretient un cercle vicieux.",
          "C": "Les trajets y sont trop courts.",
          "D": "Les applications y sont interdites."
        },
        "correctAnswer": "B"
      },
      {
        "id": 21,
        "level": "B2",
        "text": "On attribue volontiers la baisse de fréquentation des salles de cinéma aux plateformes de diffusion en continu. Les exploitants interrogés nuancent : selon eux, le prix des places et la disparition des salles de quartier jouent un rôle au moins aussi important.",
        "question": "Que pensent les exploitants ?",
        "options": {
          "A": "Les plateformes sont l'unique cause.",
          "B": "Le prix des places a baissé.",
          "C": "Le prix et la disparition des salles de quartier pèsent autant que les plateformes.",
          "D": "Les salles de quartier se multiplient."
        },
        "correctAnswer": "C"
      },
      {
        "id": 22,
        "level": "B2",
        "text": "Le nouveau règlement autorise le télétravail deux jours par semaine, « sous réserve de l'accord du gestionnaire ». Plusieurs employés craignent que cette formule ne donne lieu à des décisions inégales d'une équipe à l'autre.",
        "question": "Que craignent les employés ?",
        "options": {
          "A": "Des décisions inégales selon les gestionnaires.",
          "B": "La suppression du télétravail.",
          "C": "Une baisse de salaire.",
          "D": "Un retour obligatoire à temps plein au bureau."
        },
        "correctAnswer": "A"
      },
      {
        "id": 23,
        "level": "B2",
        "text": "Plutôt que d'interdire les téléphones en classe, cette école a choisi de les intégrer à certaines activités, tout en les rangeant dans des casiers le reste du temps. Les enseignants constatent moins de conflits qu'avec l'interdiction totale appliquée auparavant.",
        "question": "Qu'ont constaté les enseignants ?",
        "options": {
          "A": "Davantage de conflits qu'auparavant.",
          "B": "Moins de conflits qu'avec l'interdiction totale.",
          "C": "Les élèves n'utilisent plus leur téléphone.",
          "D": "L'interdiction totale fonctionnait mieux."
        },
        "correctAnswer": "B"
      },
      {
        "id": 24,
        "level": "B2",
        "text": "La ville a planté dix mille arbres en cinq ans. Le bilan est pourtant mitigé : faute d'entretien, près d'un tiers n'a pas survécu, ce qui montre que planter ne suffit pas.",
        "question": "Pourquoi le bilan est-il mitigé ?",
        "options": {
          "A": "Trop peu d'arbres ont été plantés.",
          "B": "Les habitants s'y sont opposés.",
          "C": "Le coût des arbres a explosé.",
          "D": "Près d'un tiers des arbres sont morts faute d'entretien."
        },
        "correctAnswer": "D"
      },
      {
        "id": 25,
        "level": "B2",
        "text": "Les cours de langue en ligne affichent des taux de réussite comparables à ceux des cours en présentiel… chez les apprenants autonomes. Chez les débutants peu habitués à s'organiser seuls, l'écart est en revanche significatif.",
        "question": "Pour qui les cours en ligne sont-ils moins efficaces ?",
        "options": {
          "A": "Les apprenants autonomes.",
          "B": "Les débutants peu habitués à s'organiser seuls.",
          "C": "Les étudiants avancés.",
          "D": "Tous les apprenants."
        },
        "correctAnswer": "B"
      },
      {
        "id": 26,
        "level": "B2",
        "text": "Le succès des friperies ne s'explique pas seulement par la préoccupation écologique. Pour beaucoup de jeunes, acheter d'occasion est aussi une manière d'affirmer un style unique, loin des collections identiques des grandes chaînes.",
        "question": "Quelle autre motivation le texte met-il en avant ?",
        "options": {
          "A": "Uniquement le prix bas.",
          "B": "La meilleure qualité des vêtements.",
          "C": "Le désir d'affirmer un style personnel.",
          "D": "La pression des parents."
        },
        "correctAnswer": "C"
      },
      {
        "id": 27,
        "level": "B2",
        "text": "Ce n'est pas le manque d'intérêt qui éloigne les jeunes des musées, affirme la directrice, mais le sentiment de ne pas y être à leur place. D'où son choix de confier certaines visites à des guides du même âge que les visiteurs.",
        "question": "Pourquoi la directrice confie-t-elle des visites à de jeunes guides ?",
        "options": {
          "A": "Pour que les jeunes visiteurs se sentent à leur place.",
          "B": "Pour réduire les coûts.",
          "C": "Parce que les jeunes manquent d'intérêt pour l'art.",
          "D": "Pour attirer davantage de touristes."
        },
        "correctAnswer": "A"
      },
      {
        "id": 28,
        "level": "B2",
        "text": "La hausse du prix des aliments frais pousse certains ménages à se tourner vers des produits transformés, moins chers mais moins nutritifs. Les nutritionnistes craignent que les économies d'aujourd'hui ne se paient demain en frais de santé.",
        "question": "Que craignent les nutritionnistes ?",
        "options": {
          "A": "Une pénurie d'aliments frais.",
          "B": "Des conséquences futures sur la santé.",
          "C": "Une baisse générale des prix.",
          "D": "Une hausse des salaires."
        },
        "correctAnswer": "B"
      },
      {
        "id": 29,
        "level": "B2",
        "text": "Le bénévolat d'entreprise séduit les salariés, mais les associations sont plus réservées : des interventions ponctuelles d'une journée leur demandent parfois plus d'énergie d'organisation qu'elles ne leur apportent d'aide réelle.",
        "question": "Pourquoi les associations sont-elles réservées ?",
        "options": {
          "A": "Les salariés manquent de motivation.",
          "B": "Elles refusent tout partenariat privé.",
          "C": "Les entreprises imposent leurs conditions.",
          "D": "Ces journées demandent plus d'organisation qu'elles n'apportent d'aide."
        },
        "correctAnswer": "D"
      },
      {
        "id": 30,
        "level": "C1",
        "text": "L'injonction à « suivre sa passion » dans le choix d'un métier repose sur une prémisse discutable : que la passion préexiste à l'engagement. Les recherches suggèrent au contraire qu'elle naît souvent de la maîtrise progressive d'une activité.",
        "question": "Que suggèrent les recherches ?",
        "options": {
          "A": "La passion précède toujours l'engagement.",
          "B": "La passion naît souvent de la maîtrise progressive d'une activité.",
          "C": "Il faut choisir un métier selon sa passion.",
          "D": "La passion est innée."
        },
        "correctAnswer": "B"
      },
      {
        "id": 31,
        "level": "C1",
        "text": "Les villes qui ont misé sur l'attractivité touristique en ont souvent retiré une prospérité réelle. Mais ce succès a un revers : en transformant les logements en locations de courte durée, elles ont progressivement évincé les habitants qui faisaient leur charme.",
        "question": "Quel est le revers de ce succès ?",
        "options": {
          "A": "L'éviction progressive des habitants au profit des locations touristiques.",
          "B": "Une baisse de prospérité.",
          "C": "La fuite des touristes.",
          "D": "Une hausse générale des impôts."
        },
        "correctAnswer": "A"
      },
      {
        "id": 32,
        "level": "C1",
        "text": "S'il est indéniable que l'intelligence artificielle facilite la production de textes, la question décisive est ailleurs : que devient la pensée lorsque l'effort d'écriture, qui est aussi un effort de clarification, est délégué à une machine ?",
        "question": "Quelle question l'auteur juge-t-il décisive ?",
        "options": {
          "A": "La vitesse de production des textes.",
          "B": "Le coût de ces outils.",
          "C": "Ce que devient la pensée quand on délègue l'effort d'écrire.",
          "D": "La correction orthographique."
        },
        "correctAnswer": "C"
      },
      {
        "id": 33,
        "level": "C1",
        "text": "La décroissance démographique des campagnes n'est pas une fatalité : là où les services de proximité — écoles, soins, commerces — ont été maintenus, les jeunes familles reviennent, attirées par un cadre de vie que la ville ne peut leur offrir.",
        "question": "Selon l'auteur, qu'est-ce qui fait revenir les jeunes familles ?",
        "options": {
          "A": "Des emplois mieux payés.",
          "B": "Le maintien des services de proximité.",
          "C": "Des logements gratuits.",
          "D": "La fermeture des écoles en ville."
        },
        "correctAnswer": "B"
      },
      {
        "id": 34,
        "level": "C1",
        "text": "Le droit à l'oubli numérique se heurte à une contradiction : pour effacer une information, encore faut-il savoir où elle se trouve, ce qui suppose de la répertorier — et donc, d'une certaine façon, d'en garder la trace.",
        "question": "Quelle contradiction l'auteur relève-t-il ?",
        "options": {
          "A": "Les lois interdisent l'effacement.",
          "B": "Personne ne souhaite être oublié.",
          "C": "Internet efface spontanément les informations.",
          "D": "Pour effacer une information, il faut la repérer, donc en garder la trace."
        },
        "correctAnswer": "D"
      },
      {
        "id": 35,
        "level": "C1",
        "text": "La multiplication des labels alimentaires, censée éclairer le consommateur, produit l'effet inverse : noyé sous des logos aux critères hétérogènes, il finit par s'en remettre au prix ou à l'habitude.",
        "question": "Quel effet produit cette multiplication des labels ?",
        "options": {
          "A": "Elle éclaire mieux le consommateur.",
          "B": "Elle le désoriente, au point qu'il se fie au prix ou à l'habitude.",
          "C": "Elle fait baisser les prix.",
          "D": "Elle élimine les mauvais produits."
        },
        "correctAnswer": "B"
      },
      {
        "id": 36,
        "level": "C2",
        "text": "Il serait commode de voir dans la nostalgie contemporaine un simple refus du présent. Elle témoigne plutôt d'une difficulté à se projeter : quand l'avenir cesse d'être pensé comme une promesse, le passé devient le seul horizon où loger ses espérances.",
        "question": "Selon l'auteur, que traduit surtout la nostalgie contemporaine ?",
        "options": {
          "A": "Une difficulté à envisager l'avenir comme une promesse.",
          "B": "Un simple rejet du présent.",
          "C": "Un goût savant pour l'histoire.",
          "D": "Un optimisme démesuré."
        },
        "correctAnswer": "A"
      },
      {
        "id": 37,
        "level": "C2",
        "text": "La tolérance, si elle se réduit à l'indifférence, se renie elle-même : tolérer, c'est supporter ce que l'on désapprouve ; qui n'éprouve aucun désaccord n'a, à proprement parler, rien à tolérer.",
        "question": "Selon l'auteur, qu'est-ce que tolérer ?",
        "options": {
          "A": "Rester indifférent aux opinions d'autrui.",
          "B": "Approuver toutes les opinions.",
          "C": "Supporter ce que l'on désapprouve.",
          "D": "Fuir tout désaccord."
        },
        "correctAnswer": "C"
      },
      {
        "id": 38,
        "level": "C2",
        "text": "L'expertise, longtemps tenue pour garante de la décision publique, subit une double crise : contestée par ceux qui y voient le masque d'intérêts particuliers, elle est aussi invoquée par des décideurs soucieux de se décharger de leur responsabilité.",
        "question": "En quoi consiste la double crise de l'expertise ?",
        "options": {
          "A": "Elle manque à la fois de moyens et de chercheurs.",
          "B": "Elle est contestée par certains et utilisée par d'autres pour fuir leurs responsabilités.",
          "C": "Elle est ignorée par les décideurs comme par le public.",
          "D": "Elle est devenue trop technique pour être comprise."
        },
        "correctAnswer": "B"
      },
      {
        "id": 39,
        "level": "C2",
        "text": "Toute traduction est une interprétation ; mais toute interprétation n'est pas une traduction. La nuance n'a rien de byzantin : elle sépare celui qui sert un texte de celui qui s'en sert.",
        "question": "Quelle distinction l'auteur établit-il ?",
        "options": {
          "A": "Entre texte ancien et texte moderne.",
          "B": "Entre traduire et écrire.",
          "C": "Entre auteur et lecteur.",
          "D": "Entre servir un texte et s'en servir."
        },
        "correctAnswer": "D"
      }
    ],
    "ee": [
      {
        "id": 1,
        "title": "Tâche 1 — Message",
        "prompt": "Vous avez reçu une facture d'électricité anormalement élevée. Écrivez un message à votre fournisseur pour signaler le problème, expliquer précisément pourquoi le montant vous semble erroné et demander une vérification ainsi qu'une réponse rapide.",
        "minWords": 60,
        "maxWords": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Article",
        "prompt": "Le journal de votre ville lance une rubrique « Ce que j'aurais aimé savoir avant d'immigrer ». Rédigez un article dans lequel vous racontez une difficulté inattendue que vous avez rencontrée (ou qu'un proche a rencontrée), analysez-en les causes et donnez des conseils concrets aux futurs arrivants.",
        "minWords": 120,
        "maxWords": 150
      },
      {
        "id": 3,
        "title": "Tâche 3 — Comparaison de deux documents",
        "prompt": "L'intelligence artificielle à l'école : aide précieuse ou menace pour l'apprentissage ? Lisez les deux documents ci-dessous. Partie 1 (40 à 60 mots) : présentez de manière synthétique et nuancée les deux points de vue. Partie 2 (80 à 120 mots) : défendez une position argumentée, en tenant compte des objections possibles.",
        "minWords": 120,
        "maxWords": 180,
        "documents": [
          {
            "title": "Document 1 — « Un tuteur pour chaque élève »",
            "text": "Les assistants d'intelligence artificielle offrent à chaque élève ce qu'aucune classe surchargée ne peut lui donner : des explications adaptées à son rythme, disponibles à toute heure. Pour les élèves en difficulté, souvent trop timides pour poser des questions en classe, c'est une chance inédite de rattraper leur retard."
          },
          {
            "title": "Document 2 — « Apprendre, c'est faire l'effort »",
            "text": "Un élève qui demande à une machine de rédiger sa dissertation obtient un texte, pas une compétence. L'apprentissage passe par l'effort, l'erreur et la reformulation : en supprimant ces étapes, l'intelligence artificielle risque de produire des élèves capables de rendre des devoirs impeccables, mais incapables de penser par eux-mêmes."
          }
        ]
      }
    ],
    "eo": [
      {
        "id": 1,
        "title": "Tâche 1 — Entretien dirigé",
        "prompt": "Parlez de votre parcours scolaire ou professionnel : vos choix, une réussite dont vous êtes fier(ère), un échec dont vous avez tiré une leçon, et vos objectifs pour les cinq prochaines années. (Sans préparation — 2 minutes)",
        "prepTimeSec": 0,
        "speakTimeSec": 120
      },
      {
        "id": 2,
        "title": "Tâche 2 — Exercice en interaction",
        "prompt": "Vous avez acheté un ordinateur portable en ligne il y a trois semaines et il tombe régulièrement en panne. Vous appelez le service client pour obtenir un remboursement ou un échange. Le vendeur refuse d'abord : posez vos questions, argumentez et négociez une solution. (2 minutes de préparation — 3 min 30 d'interaction)",
        "prepTimeSec": 120,
        "speakTimeSec": 210
      },
      {
        "id": 3,
        "title": "Tâche 3 — Expression d'un point de vue",
        "prompt": "« Aujourd'hui, les diplômes comptent moins que les compétences et l'expérience. » Partagez-vous cette opinion ? Défendez votre point de vue de manière nuancée, avec des arguments, des exemples précis et une conclusion. (Sans préparation — 4 min 30)",
        "prepTimeSec": 0,
        "speakTimeSec": 270
      }
    ]
  }
];
