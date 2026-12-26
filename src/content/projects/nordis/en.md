---
title: "Nordis Distribution"
summary: "The full information system of a fictional company, built with virtual machines."
role: "Third-year project, set for two. I did all of it: the network, the directory, the permissions, the Debian server and the scripts."
---

## The project

Nordis Distribution is a fictional company with five departments. I had to build its information system from nothing, in virtual machines, then prove it works, with a command, a result and a screenshot for every step.

The network is split in six, and a pfSense firewall decides what goes from one to another. I started there: as long as the network is not safe, nothing you put on it is.

## The accounts

An Active Directory gives every machine its accounts, names, addresses and time. The sixteen users come from a file: a script first checks it without creating anything, then creates each account with its groups and folder. It can be run again, and does not redo what already exists.

## Permissions

A right is never given to a person. The person joins their department’s group, and that group has a right on a folder. When someone changes jobs, one line changes. Folders have quotas, sit on mirrored disks, and appear on their own at sign-in.

A Debian server joined the same domain: you sign in with the same account. It gathers the logs of the Linux machines.

## The incidents

The final report describes twenty-five incidents, with cause and fix. For example, one server was an hour late and the directory refused to talk to it, with no message mentioning the clock. From then on, I checked the time at every start.

What I had no time to do is in there too: the second domain controller, the public zone and the backup.
