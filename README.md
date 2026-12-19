# NextGen Languages — Examen blanc TCF Canada

Plateforme d'examen blanc du TCF Canada de NextGen Languages (Constantine).

- `site/index.html` — portail candidat (adresse courte : `/examen`)
- `site/correcteur.html` — espace enseignant, protégé par code PIN (adresse courte : `/enseignant`)
- `site/tests_db.js` — base des tests (TCF Canada 1 à 4)
- `netlify/functions/` — envoi automatique des copies, résultats, correction par l'IA

Publication : Netlify relié à ce dépôt (réglages dans `netlify.toml`).
Variables Netlify nécessaires : `TEACHER_PIN`, `ANTHROPIC_API_KEY`.
Voir `LISEZ-MOI.txt` pour le guide complet.
