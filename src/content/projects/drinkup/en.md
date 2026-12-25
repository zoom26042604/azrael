---
title: "DrinkUp"
summary: "A mobile app to find a cocktail and play while you wait."
role: "I built the sign-in, Google included, the access to recipes, the favourites, the profile and the tablet version. I connected the four games to the recipes and automated the release of the app."
---

## The app

DrinkUp is a mobile cocktail app, with recipes on one side and four small games on the other.

You look for a recipe by name, ingredient or category, open its page and keep favourites. When inspiration is missing, the app picks one at random. Recipes come from a public online database, TheCocktailDB.

You can create an account with an address or with Google, then link the two.

## Four games while you wait

The first shows a cocktail and asks its name. Another does the same with spirits. The third asks you to drag the right ingredients into the glass. The last one works your memory, with a name that says the rest: "Is Your Memory Wasted". All four use the same recipes as the search.

## Three floors per feature

Every feature is split in three: where the data comes from, what the app does with it, what you see. The screen does not know whether a recipe comes from the Internet or the phone. A network failure is translated on the way, and becomes a clear message instead of a raw error. Favourites are kept on the device.

## Shipping without my PC

When a new version is tagged, a robot builds the Android app and publishes it, with a lighter file for each type of phone. The Firebase keys and the signature are added at that moment. They are never in the code.
