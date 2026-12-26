---
title: "Chapitre et Cassoulet"
summary: "A program to sort, search and read novels and manga."
role: "I built all of it: the windows, the search, the filters and the reading of the book file."
---

## The program

It is a Java program with windows, to manage novels and manga. You look for a book by word, genre or status, open its page and read its chapters.

## Reading the file

The books live in a JSON file. Usually a code library takes care of it. Here I read it by hand: finding quotes and commas, knowing where one book ends and the next begins. It takes a while, and you then understand why those tools exist.

Each error has its own type, such as "book not found" or "unreadable file", so the message on screen is precise. Filters combine: a genre, then a status, then a word.
