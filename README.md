# Mini-chatbot

Ce projet est une modification (*fork*) de [Chat UI App with el.js](https://github.com/slice-code/chat-ui)
pour illustrer le fonctionnement d'un chatbot à base de règles simples décrit dans [Mini-chatbot.md](./Mini-chatbot.md)

On n'a conservé du projet initial que la partie interface usager, dans laquelle les messages ont été traduits en français.
Le projet initial suggère plusieurs façons de connecter d'autres types de systèmes, dont l'API OpenAI.

Une [version du système est disponible sur le web](https://www.iro.umontreal.ca/~lapalme/eliza-bete/).

## Modification des règles
Pour ajouter ou modifier des règles, il suffit de modifier la valeur de la variable `patrons` au début du fichier `eliza-bete.js` et de recharger la page dans le navigateur.

## Fichiers

### Documenation
* `Mini-chatbot.md` : explication du contexte du projet
* `README.md` : ce fichier
* `image/*`: images utilisées dans la documentation et le programme.

### Programme
* `index.html` : lancement du programme, en ouvrant ce fichier dans un navigateur web
* `index.cjs` : lancement du programme avec un serveur local: `node index.cjs`
* `eliza-bete.js` : source des règles et du moteur d'appariement
* `eliza-bete-talk.js` : lancement du dialogue en ligne de commande `node eliza-bete-talk.js`
* `el.js`: framework pour faciliter la manipulation d'éléments de la page web
* `chat-ui/chat-ui.js`: code pour la création de l'interface

