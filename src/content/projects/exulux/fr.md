---
title: "Exulux"
summary: "Une application Windows qui aide à construire son personnage dans Path of Exile 2."
role: "Projet personnel. Tous les commits sont de moi."
---

## Le problème

Dans Path of Exile 2, un personnage a des centaines de réglages, et un objet trouvé par terre peut tout changer. Exulux garde les personnages, dit quoi prendre ensuite et compare l’objet qu’on vient de trouver avec celui qu’on porte.

## Ne pas réécrire ce qui existe

Les formules du jeu sont très complexes, et une référence libre existe déjà : Path of Building. Plutôt que de tout réécrire en Python, je fais tourner son vrai moteur à l’intérieur de l’application. Les chiffres affichés sont donc les siens.

## Tenir dans la durée

Les données de chaque saison du jeu sont séparées du code : une mise à jour du jeu modifie des fichiers de données, pas la logique. L’application a un installeur et se met à jour. Une nouvelle version n’est publiée que si les contrôles automatiques passent, avec une empreinte pour vérifier le fichier téléchargé.
