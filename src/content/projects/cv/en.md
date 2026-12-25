---
title: "My CV"
summary: "A CV written like code: one text, two versions."
role: "I made all of it: the layout of the CV, its two versions, the PDF check and the site."
---

## One mistake, fixed twice

Keeping two CVs by hand means fixing a mistake in one and forgetting it in the other. Here, the CV is a single text file, written with Typst. One setting picks the internship or apprenticeship version, and both PDFs come from the same text. A date changed once is changed everywhere.

And since it is text, Git keeps the history: I can see what my CV said at any moment.

## Two very different readers

A CV is read by a person, and often by recruitment software first. A handsome layout can make the text unreadable for a machine: mixed columns, letters stuck together, lost headings. So each time it is built, a check reads the PDF back as software would and makes sure everything is still there.

The site only shows the result. It does not hold a second copy of the text, which would end up saying something else.
