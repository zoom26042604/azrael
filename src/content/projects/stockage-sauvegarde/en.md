---
title: "Storage and backup"
summary: "A virtual NAS, and backups that were really restored."
role: "As a pair, Bachelor 3 lab work. The full restore and the object storage are mine."
---

## The storage

We virtualised a Synology NAS and compared RAID types before choosing one: capacity lost, how many disks can fail, time to rebuild. We settled on RAID 6, which survives two failures at once.

The NAS joined the Windows directory. Shared folders therefore follow the same accounts and groups as everything else, and two users served to check that each one only sees what they should.

## A disk over the network

The NAS also lends a whole disk to a server, using iSCSI. For Windows it is a disk like any other: it formats it and keeps its backups there. The link asks for a secret, otherwise any machine on the network could plug into it.

## Destroying to be sure

We backed up with the tool built into Windows, then with Veeam Agent. The first one gave files back on another machine. With the second I went further: rebuilding the whole server on an empty machine. The first full backup had taken twenty minutes, the restore took under five.

That is the lesson of the project. RAID protects you from a broken disk, not from a mistake or a virus. And a backup never restored is only a hope.

## Object storage

I finished with another model: files in buckets, reached over the web with a key, as with Amazon. I set it up with SeaweedFS in Docker, then used it from a client machine.

A real service would still need a copy outside the building, encrypted backups and an encrypted connection to the object storage. The report’s conclusion says so.
