---
title: "Nordis Distribution"
summary: "The full information system of a fictional company, built with virtual machines."
role: "A team of two, third-year project."
---

## The need

Nordis Distribution is a fictional company with five departments. We had to build its information system from nothing, in virtual machines, then prove it works. Proving means a command, a result and a screenshot for every step.

The network is split in six, and a pfSense firewall decides what goes from one to another. We started there: as long as the network is not safe, nothing you put on it is.

## Accounts, by script

An Active Directory gives every machine its accounts, names, addresses and time. The sixteen users come from a file: a script first checks it without creating anything, then creates each account with its groups and folder. It can be run again, and does not redo what already exists.

## Rights you can read

A right is never given to a person. The person joins their department’s group, and that group has a right on a folder. When someone changes jobs, one line changes. Folders have quotas, sit on mirrored disks, and appear on their own at sign-in.

A Debian server joined the same domain: you sign in with the same account. It gathers the logs of the Linux machines.

## Twenty-five incidents

The final report describes twenty-five of them, with cause and fix. The most telling: one server is an hour late, and the directory refuses to talk to it. No message says "look at the clock". Since then, time is checked at every start.

What we had no time to do is in there too: the second domain controller, the public zone and the backup. We chose to write it down rather than claim it was done.
