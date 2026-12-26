---
title: "My CV"
summary: "My CV and its site: a single text that produces the internship and apprenticeship versions."
role: "I made all of it: the layout of the CV, its two versions, the PDF check and the site."
---

## One text for two CVs

This project makes my CV and puts it online. I write the content once, a program turns it into two PDFs, one for an internship and one for an apprenticeship, and a small site lets you read and download them.

With two separate CVs, you end up fixing a mistake in one and forgetting it in the other. Mine is a single text file, written with Typst. One setting picks the internship or apprenticeship version, and both PDFs come from the same text.

And since it is text, Git keeps the history: I can see what my CV said at any moment.

## Checking the PDF

A CV is read by a person, and often by recruitment software first. A handsome layout can make the text unreadable for a machine: mixed columns, letters stuck together, lost headings. So each time it is built, a check reads the PDF back as software would and makes sure everything is still there.

The site shows these PDFs directly, without copying their text.
