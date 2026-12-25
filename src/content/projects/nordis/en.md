---
title: "Nordis Distribution"
summary: "The full information system of a fictional company, built with virtual machines."
role: "A team of two, third-year project."
---

## The need

The company has five departments, and each should only see what concerns it. We had to build its whole information system from nothing, in virtual machines, then prove that it works.

## Separate first

The network is split in six, and a firewall decides what goes from one to another. We started there: as long as the network is not safe, nothing you put on it is.

A central directory then handles accounts, workstation policies and Windows updates. Shared folders have quotas and rights per department.

## Windows and Linux together

A Debian server joined the same domain: you log in with the same account. Its disks are mirrored, and it gathers the logs of the other machines, so nobody has to look for a fault in five places.

## Writing for the next person

A large part of the work was writing: an operations manual with every step, the incidents we met and how they were solved. The goal was for someone else to take over without us.
