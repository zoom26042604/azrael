---
title: "Nordis Distribution"
summary: "Le système d’information complet d’une entreprise fictive, monté en machines virtuelles."
role: "À deux, projet de Bachelor 3."
---

L’entreprise a cinq services, et chacun ne doit voir que ce qui le concerne. Le réseau est donc découpé en six, et un pare-feu pfSense décide de ce qui passe de l’un à l’autre.

Un domaine Active Directory gère les comptes, les adresses, les règles des postes et les mises à jour Windows. Les fichiers partagés ont des quotas et des droits par service. Un serveur Debian a rejoint le même domaine, avec des disques en miroir, et reçoit les journaux.

Une grande part du travail a été d’écrire : un dossier d’exploitation, avec les incidents rencontrés et la façon dont ils ont été réglés, pour que quelqu’un d’autre puisse reprendre l’ensemble.
