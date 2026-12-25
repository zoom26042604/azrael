---
title: "Chapitre et Cassoulet"
summary: "A library of novels and manga, named after Toulouse’s most famous dish."
role: "I built all of it: the windows, the search, the filters and the reading of the book file."
---

## The library

It is a Java program with windows, to manage novels and manga. You look for a book by word, genre or status, open its page and read its chapters.

## Reading a file yourself

The books live in a JSON file. Usually a code library takes care of it. Here I read it by hand: finding quotes and commas, knowing where one book ends and the next begins. It takes a while, and you then understand why those tools exist.

Each error has its own name. "Book not found" and "unreadable file" are not fixed the same way, and the message on screen can finally help. Filters combine: a genre, then a status, then a word.
