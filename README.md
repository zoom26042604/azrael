### Azrael

Mon portfolio, en ligne sur [nathan-ferre.fr](https://nathan-ferre.fr). J'étudie l'infrastructure, alors le site est une coupe de terrain : on descend en ascenseur, une couche par année, une salle par projet, jusqu'au serveur qui fait tourner la page.

![La surface, puis la première couche de projets](docs/apercu.webp)

### Le lancer

Il faut Node 22.23 ou plus récent.

```bash
git clone https://github.com/zoom26042604/azrael.git
cd azrael
npm install
npm run dev
```

`npm run post` lance à côté un faux service d'envoi pour essayer la carte postale. `npm test` vérifie les fiches des projets, les dessins et l'envoi, `npm run check` les types.

### Ajouter un projet

Créer un dossier dans `src/content/projects` avec `project.yaml` pour les faits, `fr.md` et `en.md` pour les textes. La salle se creuse seule à la bonne profondeur, et la construction s'arrête si une langue ou un dessin manque. Les dessins sont dans `src/lib/figures.ts`. Un schéma animé se décrit aussi dans `project.yaml` : des étapes, des flèches, et le dessin se place tout seul.

### Pourquoi Astro et plus Next.js

La première version était en Next.js, avec un serveur Node, un formulaire et une clé d'envoi de mails. Les pages ne changent pourtant que quand je les modifie. Elles sont maintenant préparées à la construction et servies par nginx. Seule la carte postale a besoin d'un serveur : un petit service à part, dans `post`, qui m'envoie le message par mail et ne garde rien.

Les polices Protest Strike et Familjen Grotesk sont sous licence OFL, jointe dans `src/assets/fonts`.
