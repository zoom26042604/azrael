---
title: "Exulux"
summary: "Une application Windows qui conseille un joueur de Path of Exile 2 : quoi prendre, quoi porter, quoi jeter."
role: "J’ai tout développé : l’application, le lien avec le moteur de Path of Building, la lecture des captures d’écran, l’installeur et les mises à jour."
---

## L’application

Exulux est un assistant pour Path of Exile 2, un jeu où l’on construit son personnage à partir de centaines de réglages. On y enregistre ses personnages, et l’application répond aux deux questions qui reviennent sans cesse : que prendre ensuite, et cet objet que je viens de trouver est-il meilleur que le mien ?

Pour comparer un objet, on le copie depuis le jeu, ou on donne une capture d’écran que l’application sait lire. Elle affiche ce qu’on gagne et ce qu’on perd. Tout reste sur l’ordinateur.

## Ne pas réécrire ce qui existe

Les formules du jeu sont très complexes, et une référence libre existe déjà : Path of Building, écrit en Lua. Tout réécrire en Python aurait donné des chiffres presque justes, donc faux. Je fais donc tourner son vrai moteur à l’intérieur de l’application, sans son interface. Les dégâts et la résistance affichés sont les siens.

L’écran est une page web, servie par le programme lui-même et montrée dans une fenêtre Windows. Le serveur n’écoute que l’ordinateur où il tourne.

## Suivre un jeu qui bouge

Chaque saison du jeu a son dossier : dates, récompenses, noms des objets. Quand une mise à jour sort, je change ces fichiers, pas la logique. Une commande recalcule alors des personnages de référence et dit ce qui est cassé, ce qui a changé et ce qui est intact.

Le journal du jeu peut aussi être lu, pour suivre le niveau et la zone. C’est éteint au départ, et les lignes de discussion sont ignorées. Rien ne quitte le PC.

## Livrer pour de vrai

Exulux est fait pour être installé par d’autres que moi. L’installeur ne demande pas les droits d’administrateur. Une mise à jour ne télécharge que les fichiers changés, et chacun est comparé à une empreinte. Si la nouvelle version ne démarre pas, la précédente revient seule.

L’installeur est passé de 140 à 39 Mo en livrant des images déjà préparées, et le premier démarrage est plus rapide.
