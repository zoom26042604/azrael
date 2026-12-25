---
title: "Stockage et sauvegarde"
summary: "Un travail de cours en deux volets : monter un stockage partagé, puis sauvegarder un serveur et le reconstruire."
role: "À deux, travaux pratiques de Bachelor 3. La restauration complète et le stockage objet sont de moi."
---

## Le stockage

Le but de ce travail était de protéger les données d’une petite entreprise, sur des machines virtuelles : un endroit commun pour ranger les fichiers, des droits selon les personnes, des sauvegardes, et la preuve qu’on sait tout remettre en marche après une panne.

On a virtualisé un NAS Synology et comparé les types de RAID avant d’en choisir un : la capacité perdue, le nombre de disques qui peuvent lâcher, le temps de reconstruction. Le choix s’est arrêté sur le RAID 6, qui supporte deux pannes en même temps.

Le NAS a rejoint l’annuaire Windows. Les dossiers partagés suivent donc les mêmes comptes et les mêmes groupes que le reste, et deux utilisateurs ont servi à vérifier que chacun voit seulement ce qu’il doit voir.

## Un disque par le réseau

Le NAS prête aussi un disque entier à un serveur, avec le protocole iSCSI. Pour Windows, c’est un disque comme un autre : il le formate et y range ses sauvegardes. La liaison demande un secret, sinon n’importe quelle machine du réseau pourrait s’y brancher.

## Détruire pour vérifier

On a sauvegardé avec l’outil intégré à Windows, puis avec Veeam Agent. Le premier a rendu des fichiers sur une autre machine. Pour le second, je suis allé plus loin : reconstruire le serveur entier sur une machine vide. La première sauvegarde complète avait pris vingt minutes, la restauration en a pris moins de cinq.

C’est la leçon du projet. Le RAID protège d’un disque qui casse, pas d’une erreur ni d’un virus. Et une sauvegarde jamais restaurée est seulement un espoir.

## Le stockage objet

J’ai terminé par un autre modèle : des fichiers dans des seaux, accessibles par le web avec une clé, comme chez Amazon. Je l’ai monté avec SeaweedFS dans Docker, puis utilisé depuis un poste client.

Pour un vrai service, il manquerait une copie hors du bâtiment, le chiffrement des sauvegardes et une connexion chiffrée au stockage objet. C’est écrit dans la conclusion du dossier.
