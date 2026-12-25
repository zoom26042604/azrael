---
title: "Homelab"
summary: "Mon propre serveur, que j’installe et j’entretiens seul. Il héberge ce site, mon CV et mes outils."
role: "J’ai tout fait, de l’installation à l’entretien : le serveur, les déploiements, les mesures et les sauvegardes."
---

## Une seule source de vérité

Mon homelab est un serveur loué, où j’héberge moi-même ce que je fabrique au lieu de le confier à un service tout prêt. On y trouve ce portfolio, le site de mon CV, un jeu et mes outils personnels. C’est là que je pratique mon métier pour de vrai : installer, mettre à jour, surveiller, réparer.

Tout ce qui tourne sur ce serveur est décrit dans un dépôt Git : chaque site, chaque outil, sa mémoire, ses contrôles de santé. Je ne change rien à la main. J’écris l’état que je veux, un robot le compare à l’état réel et corrige l’écart.

L’avantage se voit le jour où quelque chose casse : l’historique dit ce qui a changé et quand, et revenir en arrière consiste à remettre la version d’avant.

## Des sites qu’on peut jeter

Un site comme celui-ci ne garde rien. On peut l’arrêter, le supprimer et le recréer à l’identique en quelques secondes. Une base de données, c’est l’inverse : elle a une identité et un disque qui doit lui survivre. Séparer ces deux familles est la chose la plus utile que ce projet m’a apprise.

Chaque application annonce aussi ce qu’elle consomme et comment vérifier qu’elle va bien. Si elle ne répond plus, elle est relancée sans moi.

## Voir avant de subir

Des mesures sont relevées en continu et affichées sur des tableaux. Un autre outil vérifie que les sites répondent vraiment, vus du dehors. Les deux ne disent pas la même chose : un programme peut aller très bien sur le serveur et rester introuvable pour un visiteur.

## Ce que je garde pour moi

Le détail de l’installation reste volontairement flou ici : c’est un vrai serveur, pas une maquette. Dire quels outils l’administrent et comment on y entre n’apprendrait rien d’utile à un recruteur, et beaucoup à quelqu’un d’autre. J’en parle volontiers de vive voix.
