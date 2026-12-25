---
title: "GoskBot"
summary: "A Discord bot that tells jokes and runs polls."
role: "Solo, course project."
---

It tells jokes, runs polls and answers the commands of the Discord server.

Each command is a class of its own, and a dispatcher picks the right one. Adding a command does not mean changing the others: it is the Command design pattern, seen in class and used for real.

The bot’s secret token stays in a file that is never sent to Git.
