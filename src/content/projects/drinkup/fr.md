---
title: "DrinkUp"
summary: "Une application mobile pour trouver un cocktail et jouer en attendant."
role: "J’ai développé la connexion, dont celle avec Google, l’accès aux recettes, les favoris, le profil et la version tablette. J’ai relié les quatre jeux aux recettes et automatisé la publication de l’application."
---

## L’application

DrinkUp est une application mobile de cocktails, avec des recettes d’un côté et quatre petits jeux de l’autre.

On cherche une recette par nom, par ingrédient ou par catégorie, on ouvre sa fiche et on garde ses favoris. Quand l’inspiration manque, l’application en tire un au hasard. Les recettes viennent d’une base publique en ligne, TheCocktailDB.

On peut créer un compte avec une adresse ou avec Google, puis relier les deux.

## Les jeux

Le premier montre un cocktail et demande son nom. Un autre fait la même chose avec des alcools. Le troisième demande de glisser les bons ingrédients dans le verre. Le dernier fait travailler la mémoire, avec un nom qui dit bien le reste : « Is Your Memory Wasted ». Les quatre se servent des mêmes recettes que la recherche.

## L’organisation du code

Chaque fonction est découpée en trois : d’où viennent les données, ce que l’application en fait, ce qu’on voit. L’écran ne sait pas si une recette arrive d’Internet ou du téléphone. Une panne de réseau est transformée en message clair avant d’arriver à l’écran. Les favoris sont gardés sur l’appareil.

## La publication

Quand on marque une nouvelle version, un robot construit l’application Android et la publie, avec un fichier plus léger pour chaque type de téléphone. Les clés de Firebase et la signature sont ajoutées à ce moment-là, pour ne pas les mettre dans le code.
