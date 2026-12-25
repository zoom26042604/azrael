---
title: "YTraffic"
summary: "Prévoir l’affluence du métro de Toulouse selon l’heure, la météo et les événements."
role: "En équipe. J’ai fait l’interface, le modèle est l’œuvre de mes coéquipiers."
---

## Le projet

À quelle heure le métro de Toulouse sera-t-il plein ? YTraffic essaie de répondre selon l’heure, la météo et les événements en ville. C’est un projet YBOOST, fait en équipe.

## Ma partie : l’écran

J’ai fait l’interface. On choisit une ligne, puis une station, et une courbe montre l’affluence prévue au fil de la journée. On peut poser dessus la température, l’humidité et la pluie, pour voir si elles bougent ensemble.

J’ai commencé avec de fausses données, le temps que le modèle existe. Quand il a été prêt, j’ai branché ses vraies estimations à la place. La note de fiabilité du modèle est affichée à côté de la courbe, parce qu’une prévision sans elle a l’air d’une certitude.

Le site fonctionne quel que soit l’endroit où l’API est hébergée : c’est le serveur web qui fait suivre les demandes.

## Une astuce à retenir

Le modèle est l’œuvre de mes coéquipiers, mais j’en ai retenu une idée. Pour un ordinateur, 23 h et minuit sont deux nombres très éloignés. Il faut placer l’heure sur un cercle pour qu’elles redeviennent voisines.
