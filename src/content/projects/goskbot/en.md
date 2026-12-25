---
title: "GoskBot"
summary: "A bot for Discord servers: it tells jokes and runs polls."
role: "I built all of it: the command dispatcher, the jokes and the polls."
---

## What it can do

GoskBot is a Discord bot. It answers when you check it is there, lists its commands and tells jokes taken from an online service. It also runs polls: you write a question and two to five answers, it puts the numbers under the message and everyone votes with a click.

## Adding without changing

Each command is a class of its own, with a name and an action. A dispatcher reads the first word of the message and calls the right one. Adding a command means writing a class and putting it on the list, without touching the others. It is the "Command" pattern, seen in class and used for real.

The bot’s secret token stays in a file that is never sent to Git. Anyone who had it could speak in the bot’s place.
