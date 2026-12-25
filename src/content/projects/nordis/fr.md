---
title: "Nordis Distribution"
summary: "Le système d’information complet d’une entreprise fictive, monté en machines virtuelles."
role: "À deux, projet de Bachelor 3."
---

## Le besoin

Nordis Distribution est une entreprise fictive de cinq services. Il fallait construire son système d’information à partir de rien, en machines virtuelles, puis prouver qu’il fonctionne. Prouver veut dire une commande, un résultat et une capture pour chaque étape.

Le réseau est découpé en six, et un pare-feu pfSense décide de ce qui passe de l’un à l’autre. Nous avons commencé par là : tant que le réseau n’est pas sûr, rien de ce qu’on pose dessus ne l’est.

## Les comptes, par script

Un annuaire Active Directory donne à toutes les machines les comptes, les noms, les adresses et l’heure. Les seize utilisateurs viennent d’un fichier : un script le contrôle d’abord sans rien créer, puis crée chaque compte avec ses groupes et son dossier. On peut le relancer, il ne refait pas ce qui existe déjà.

## Des droits qui se lisent

Un droit n’est jamais donné à une personne. La personne entre dans le groupe de son service, et ce groupe a un droit sur un dossier. Quand quelqu’un change de poste, on change une ligne. Les dossiers ont des quotas, sont sur des disques en miroir, et apparaissent tout seuls à l’ouverture de session.

Un serveur Debian a rejoint le même domaine : on s’y connecte avec le même compte. Il rassemble les journaux des machines Linux.

## Vingt-cinq incidents

Le dossier final en décrit vingt-cinq, avec la cause et la solution. Le plus parlant : un serveur a une heure de retard, et l’annuaire refuse de lui parler. Aucun message ne dit « regarde l’horloge ». Depuis, l’heure se vérifie à chaque reprise.

Ce que nous n’avons pas eu le temps de faire y est aussi : le second contrôleur de domaine, la zone publique et la sauvegarde. Nous avons préféré l’écrire plutôt que de l’annoncer comme fait.
