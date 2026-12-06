# Journal de développement

---
## Semaine 01 :
Date : 13/02/2026

### Réalisé
- Affichage d'un rectangle centré à la position de chaque particule (Particle::draw)

### Améliorations éventuelles/Interaction
- Touche **A** : ralentir la simulation (diminue le deltaTime de 10%)
- Touche **Z** : accélérer la simulation (augmente le deltaTime de 10%)
- **Clic gauche** : affiche les coordonnées du clic dans la console
- **Glisser souris (bouton gauche enfoncé)** : affiche les coordonnées du déplacement dans la console

### Difficultés rencontrées
Aucune

### Réponses aux éventuelles questions explicites du sujet ("répondez dans le readme") :
Pas de questions explicites

---
## Semaine 02 :
Date : 20/02/2026

### Réalisé
- Dessin de toutes les particules via ParticleManager::draw, appelé depuis Engine::draw
- Création de la classe Generator (generator.js) avec zone de génération (center, size)
- Initialisation aléatoire de la position des particules dans la zone du générateur (Generator::initParticle)
- Intégration du générateur dans ParticleManager et Engine
- Ajout de couleurs aléatoires pour chaque particule (Particle::color)
- Création de generatorList dans ParticleManager pour stocker les générateurs
- Gestion de vie/mort des particules (isAlive, minLife, maxLife, mise à jour dans ParticleManager::update)
- Synchronisation des événements souris avec requestAnimationFrame
- Création de SelectableManager pour la sélection et le déplacement
- Déplacement des générateurs à la souris

### Améliorations éventuelles/Interaction
- Clic gauche + glisser sur le centre d’un générateur : déplacement fluide
- Logs console pour confirmer la sélection

### Difficultés rencontrées
- Gestion de la liste des générateurs
- Gestion de la durée de vie
- Réglage de la tolérance de sélection à la souris

### Réponses aux éventuelles questions explicites du sujet ("répondez dans le readme") :
- Les console.log de debug ont été limités pour éviter de saturer la console

---
## Semaine 03 :
Date : 06/03/2026

### Réalisé
- Mise en place des obstacles :
  - Classe Circle (center, radius)
  - Classe Segment (a, b)
  - Classe ObstacleManager (liste + add + draw)
- Enrichissement de Generator pour la vitesse initiale aléatoire à la naissance :
  - Ajout des bornes vMin / vMax
  - Ajout d’un setter setVelocityRange(vMin, vMax)
  - Initialisation aléatoire de p.velocity dans Generator::initParticle
  - Synchronisation de oldPosition / oldVelocity dès la naissance
- Tests avec plusieurs générateurs configurés avec des plages de vitesses différentes (vers le haut, vers la droite, toutes directions)
- Intégration d’un ObstacleManager dans Engine
- Affichage des obstacles depuis Engine::draw
- Création d’obstacles de test dans Engine::initialize
- Sélection/manipulation des obstacles via SelectableManager
- Circle::distance et Circle::move complétés
- Segment::distance complété avec les zones a, b, line (produit scalaire + distance à la droite)
- Segment::move selon la zone sélectionnée (extrémité a, extrémité b, ou segment complet)
- Amélioration de l’interaction segment : réduction du segment pour l’affectation de zone (moins d’ambiguïté près des extrémités)
- Gestion visuelle de la sélection :
  - setColor/getColor ajoutés aux objets sélectionnables (Circle, Segment, Generator)
  - Changement de couleur à la sélection
  - Restauration de la couleur au relâchement souris (SelectableManager::deselect)
- Ajout de l’événement de relâchement souris dans le cycle synchronisé (InteractEngine::mouseUp -> Engine::deselectMouse -> Engine::updateData)
- Mouvement des particules (chapitre mouvement) :
  - Ajout de velocity à Particle (valeur par défaut faible)
  - Ajout de oldPosition et oldVelocity
  - Ajout de Particle::motion(deltaTime) avec Euler explicite : p = p_old + v * dt
- Adaptation de ParticleManager::update pour appeler motion(deltaTime) sur les particules vivantes
- Passage de deltaTime depuis Engine::updateData vers ParticleManager::update
- Ajout de Vector.mul(k, u) pour la multiplication scalaire

### Améliorations éventuelles/Interaction
- Clic gauche sur un obstacle proche : sélection (mise en évidence couleur)
- Glisser bouton gauche enfoncé : déplacement de l’objet sélectionné
- Relâcher bouton gauche : désélection + retour à la couleur initiale
- Les touches **A**/**Z** permettent d’observer directement l’impact de deltaTime sur la vitesse apparente de l’animation

### Difficultés rencontrées
- Bien distinguer les zones de sélection d’un segment
- Éviter les comportements gênants près des extrémités du segment
- Cohérence des états old/new pour préparer les prochains chapitres (forces/collisions)

### Réponses aux éventuelles questions explicites du sujet ("répondez dans le readme") :
- Distances de sélection vérifiées pendant le développement via logs console (désactivables)
- Le mouvement suit l’approximation d’Euler explicite demandée dans le cours

---
## Semaine 05 :
Date : 24/03/2026

### Réalisé
- Intégration complète des **Forces** (TP 03) :
  - Ajout de l'attribut force sur les particules et d'une méthode pour calculer la résultante des forces.
  - Implémentation de la **gravité**, modifiant l'accélération et donc la vitesse (v_new = v_old + a_new * deltaTime).
  - Ajout d'une force d'attraction vers la souris activée via le **clic droit** maintenu ($F = k / d^2 \times (m - p)$).
  - Création des classes Attractor et AttractorManager pour gérer plusieurs attracteurs / répulseurs fixes sur la scène, sélectionnables et déplaçables comme le reste des objets (intégration au SelectableManager).
  - Implémentation d'une force de **frottement** ($f = -c \times v$).
  - Mise en place de différentes scènes (ex. loadScene1, loadScene2) chargeables.
- Début de la **Détection de Collision** (TP 04) :
  - Création de méthodes detect(p_old, p_new) dans Circle et dans Segment.
  - Mise en place d'une boucle systématique Engine::collision() pour vérifier chaque particule contre chaque obstacle.
  - Squelette de fonction Engine::solveCollision().
  - Détection précise pour le composant **Cercle** (In/Out Test), calcul du point d'intersection estimé (milieu) et calcul de la **normale** à la collision.
  - Visualisation du bon fonctionnement de la détection en figeant les particules sur leur ancienne position lorsqu'une collision se produit.

### Améliorations éventuelles/Interaction
- **Clic Droit enfoncé + mouvement** : Attire toutes les particules vers le curseur avec l'intensité calculée dynamiquement.
- Déplacement des attracteurs à la volée avec le clic gauche, affectant immédiatement les flux de particules.
- Passage progressif de la pure cinématique à un système physique complet (Euler Explicite, somme des forces).

### Difficultés rencontrées
- Bien équilibrer les valeurs de constantes physiques (gravité, facteur $k$ des attracteurs pour éviter les accélérations infinies, et friction) pour obtenir un comportement visuel stable.
- Les particules qui traversent les obstacles si on bouge ces derniers trop vite avec la souris (comportement prévisible documenté dans le cours avant la gestion des obstacles dynamiques).


### Rendu final :
Date :

Précisez les éventuelles fonctionnalités non réalisées, dysfonctionnements, etc :


Précisez l’interaction (touches spécifiques, etc) :


Précisez les éventuelles améliorations apportées par rapport à ce qui est décrit dans les sujets :
