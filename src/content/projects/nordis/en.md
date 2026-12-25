---
title: "Nordis Distribution"
summary: "The full information system of a fictional company, built with virtual machines."
role: "A team of two, third-year project."
---

The company has five departments, and each should only see what concerns it. The network is split in six, and a pfSense firewall decides what goes from one to another.

An Active Directory domain handles accounts, addresses, workstation policies and Windows updates. Shared files have quotas and rights per department. A Debian server joined the same domain, with mirrored disks, and receives the logs.

A large part of the work was writing: an operations manual, with the incidents we met and how they were solved, so that someone else could take over.
