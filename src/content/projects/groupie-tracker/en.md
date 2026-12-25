---
title: "Groupie Tracker"
summary: "A site to discover music groups: their members, their albums and their concerts on a map."
role: "I built the search with its suggestions, the filters, and much of the layout and navigation."
---

## The site

Groupie Tracker is a site to discover music groups, built on an online data source.

You look for a band, open its page and see its members, beginnings, first album and concerts on a map. The home page draws ten artists at random. The search suggests names as you type, and filters sort by creation date, first album, number of members or place.

The look is inspired by Spotify.

## Four sources at once

The data comes from an outside service, split in four: artists, places, dates, and what links them. Asking for them one after another would mean waiting four times. So the server asks for them together and goes on when the last one arrives. If one fails, the error is raised instead of leaving a half-empty page.

This is where I learned to query an API and fill pages from a server. The same year, I used Go again for LeForum, with a database and accounts.
