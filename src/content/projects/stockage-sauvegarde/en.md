---
title: "Storage and backup"
summary: "A virtual NAS, and backups that were really restored."
role: "A team of two, third-year lab work."
---

## Storage

We virtualised a Synology NAS and compared RAID types before choosing one: how much capacity you lose, how many disks may fail. We then offered a disk of the NAS to a Windows server over the network. To Windows, it is a disk like any other.

## Backup

We made backups with the tool built into Windows, then with Veeam Agent, to compare them. Above all, we restored: a backup you have never restored is worth nothing.

Every step is documented with screenshots, including what did not work the first time.
