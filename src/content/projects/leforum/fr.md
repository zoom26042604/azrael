---
title: "LeForum"
summary: "Un forum complet en Go, avec seulement la bibliothèque du langage."
role: "À trois. J’ai fait 145 commits sur 202."
---

Des sujets, des réponses, des rôles et de la modération. On peut se connecter avec son compte Google ou GitHub.

En Go, on peut écrire un site complet sans framework, et c’est ce qu’on a fait. Le code est découpé en couches : ce qui reçoit la demande, ce qui applique les règles, ce qui parle à la base. Entre les deux premières, de petits filtres vérifient qui vous êtes et ce que vous avez le droit de faire.

Une tâche de fond supprime chaque heure les connexions expirées. C’est peu de code, et un bon exemple de ce que Go fait bien : plusieurs choses à la fois.
