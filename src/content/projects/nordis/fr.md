---
title: "Nordis Distribution"
summary: "Le système d’information complet d’une entreprise fictive, monté en machines virtuelles."
role: "À deux, projet de Bachelor 3."
---

## Le besoin

L’entreprise a cinq services, et chacun ne doit voir que ce qui le concerne. Il fallait construire tout son système d’information à partir de rien, en machines virtuelles, puis prouver qu’il fonctionne.

## Cloisonner d’abord

Le réseau est découpé en six, et un pare-feu décide de ce qui passe de l’un à l’autre. Nous avons commencé par là : tant que le réseau n’est pas sûr, rien de ce qu’on pose dessus ne l’est.

Un annuaire central gère ensuite les comptes, les règles appliquées aux postes et les mises à jour Windows. Les dossiers partagés ont des quotas et des droits par service.

## Windows et Linux ensemble

Un serveur Debian a rejoint le même domaine : on s’y connecte avec le même compte. Ses disques sont en miroir, et il rassemble les journaux des autres machines, ce qui évite de chercher une panne à cinq endroits.

## Écrire pour le suivant

Une grande part du travail a été d’écrire : un dossier d’exploitation avec chaque étape, les incidents rencontrés et la façon dont ils ont été réglés. Le but était que quelqu’un d’autre puisse reprendre l’ensemble sans nous.
