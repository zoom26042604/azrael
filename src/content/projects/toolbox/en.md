---
title: "Toolbox"
summary: "A command-line toolbox: create a project, tidy my files, back up my work."
role: "I made all of it: every command, the installation and the Sunday task."
---

## Gestures repeated too often

Toolbox is a set of small commands I wrote for my Linux computer. Each replaces a chore I used to do by hand, and runs as one line in the terminal.

Creating a project in the right place with the right files, seeing where all my repositories stand, saving work not sent yet, tidying downloads: after repeating these gestures, I turned them into commands. They are written in Bash and Python, and kept in a repository with their install script.

## Moving without fear

A script that moves files is scary, and rightly so. So I write a plan, one line per move. The command shows what it would do and stops there. You have to ask it to act. It refuses if the destination already exists or if a program is working in the folder. Every action goes into a log, which can be played backwards.

Deleting does not really exist either: the file goes to a dated bin.

## What only exists on this PC

Code not sent yet, a change in progress, an attempt put aside: if the disk fails, it is lost. One command goes through my repositories, finds only what exists nowhere else, and saves it in a private repository. Working files are never changed, and secrets are left out.

## Without thinking about it

Every Sunday evening, the system runs the inventory, the backup and the tidying by itself. A backup that depends on my memory would end up not being done.
