---
title: "Homelab"
summary: "Mon propre serveur, que j’installe et j’entretiens seul. Il héberge ce site, mon CV et mes outils."
role: "J’ai tout fait, de l’installation à l’entretien : le serveur, les déploiements, les mesures et les sauvegardes."
---

## Le serveur

Mon homelab est un serveur loué, où j’héberge moi-même ce que je fabrique au lieu de le confier à un service tout prêt. On y trouve ce portfolio, le site de mon CV, un jeu et mes outils personnels. Je m’en sers aussi pour apprendre à installer, mettre à jour, surveiller et réparer un serveur.

J’ai commencé en janvier 2024 avec Docker et Docker Compose. Tout est passé sur Kubernetes en 2026.

Tout ce qui tourne sur ce serveur est décrit dans un dépôt Git : chaque site, chaque outil, sa mémoire, ses contrôles de santé. Je ne change rien à la main. J’écris l’état que je veux, un robot le compare à l’état réel et corrige l’écart.

Quand quelque chose casse, l’historique dit ce qui a changé et quand, et revenir en arrière consiste à remettre la version d’avant.

## Les sites et les bases de données

Un site comme celui-ci ne garde rien. On peut l’arrêter, le supprimer et le recréer à l’identique en quelques secondes. Une base de données a besoin de garder son nom et son disque, même si on la redémarre. Apprendre à traiter les deux différemment est ce qui m’a le plus servi dans ce projet.

Chaque application annonce aussi ce qu’elle consomme et comment vérifier qu’elle va bien. Si elle ne répond plus, elle est relancée sans moi.

## La surveillance

Des mesures sont relevées en continu et affichées sur des tableaux. Un autre outil vérifie de l’extérieur que les sites répondent. Il faut les deux, car un programme peut aller très bien sur le serveur et rester introuvable pour un visiteur.

## Ce que je ne détaille pas

Ce serveur est en service, donc je ne dis pas ici quels outils l’administrent ni comment on y accède. Je peux en parler de vive voix.
