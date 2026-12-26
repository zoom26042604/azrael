---
title: "PokeTeammates"
summary: "A data analysis to find the best team of six Pokémon."
role: "I wrote the six analysis notebooks: data cleaning, statistics, types, strengths, weaknesses and the choice of the team."
---

## The project

PokeTeammates is a data analysis project. We start from each Pokémon’s numbers, study them, and a program ends up suggesting a team of six that complete each other.

Taking the six strongest does not work: if they all fear water, one opponent is enough.

One teammate collected the data from an online service. Another then looked for teams by generation and with an imposed type. I wrote the six analysis notebooks in between.

## The six notebooks

Clean, describe, look at types, combat strengths, weaknesses, then choose. Each notebook asks a question and saves its result. So you can start again at the fourth without running the first three.

## Choosing the team

Each Pokémon gets a score: raw strength counts for forty percent, defence for a quarter, and other criteria for the rest. Then the team is built one member at a time. At each turn, the program looks at what is missing and takes the one that helps most.

This method is fast, but it never goes back on a choice. So nothing guarantees that the team it finds is the best of all.
