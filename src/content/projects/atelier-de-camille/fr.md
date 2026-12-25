---
title: "L’Atelier de Camille"
summary: "Mon stage : une plateforme de réservation pour une prothésiste ongulaire."
role: "Stage chez Loud, en équipe. J’ai fait les réservations côté serveur et la page d’inscription."
---

Les clientes veulent réserver depuis leur téléphone. Camille veut garder la main : pas de réservation sans créneau ouvert par elle, et chaque demande passe par sa validation.

Je suis arrivé sur un projet déjà commencé par d’autres. J’ai d’abord lu et comparé le code avec le cahier des charges, puis pris en charge les réservations : le modèle, les actions de l’administratrice, et la lecture, où chaque cliente ne voit que les siennes.

Le prix est recopié dans la réservation au moment où elle est créée. Si Camille change ses tarifs, les réservations passées ne bougent pas.

En testant avec plusieurs comptes, j’ai vu qu’un accès refusé renvoyait une erreur serveur au lieu d’un refus propre. Le problème venait du traitement central des erreurs, et le corriger là a réglé tous les cas concernés d’un coup.
