# Simulateur de particules 2D

Une simulation interactive sur Canvas permet d’observer des particules qui naissent dans des générateurs, rencontrent des obstacles et réagissent à l’attraction de la souris. L’application utilise les modules JavaScript natifs du navigateur.

**Contributeurs identifiés dans le journal du projet** — Aymane Harriga et Cédric Trinh.

## Essayer

Depuis ce dossier, lancer `python -m http.server 8000 --bind 127.0.0.1`, puis ouvrir `http://127.0.0.1:8000/`. Aucun paquet npm n’est nécessaire.

1. Passer de **Scène 1** à **Scène 2** pour comparer les configurations.
2. Déplacer un générateur ou un obstacle en maintenant le bouton gauche. Utiliser le bouton droit pour attirer les particules.
3. Modifier l’attraction et le frottement avec les champs au-dessus du canevas. Les touches **A** et **Z** ralentissent et accélèrent la simulation.

## Organisation

`script/main.js` relie les contrôles au moteur. `script/engine/` gère les scènes et les interactions, `script/particle/` les générateurs et les particules, et `script/obstacle/` les segments et les cercles. Les étapes de réalisation sont conservées dans le [journal du projet](JOURNAL.md).

## Licence

La licence MIT couvre les contributions dont Aymane Harriga détient les droits. Les contributions des coauteurs, les supports de cours, les dépendances et les médias conservent leurs propres conditions. Avant redistribution, confirmer les droits des éléments tiers dont la licence reste indéterminée. [Texte de la licence MIT](LICENSE).
