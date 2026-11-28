---
title: Développement d'une version d'Eliza en français
author: Guy Lapalme
description: Mini-chatbot
---

<center style="font-size:3em; font-family: 'Open Sans'; font-weight: bold">Construire un chatbot</center>

<center><a href="mailto:lapalme@iro.umontreal.ca">Guy Lapalme</a><br/>RALI-DIRO<br/>Université de Montréal<br/>Novembre 2026</center>

La plupart des gens sont maintenant habitués à dialoguer à l'aide d'un champ de texte dans lequel un message est tapé. La réponse de l'interlocuteur revient alors sous la forme d'une bulle. Ce type d'interface a été popularisé avec les systèmes de messagerie instantanée (SMS) originalement introduits avec des limites sur la longueur des messages pour limiter les coûts des communications téléphoniques.

Avec les progrès d'internet, ces limitations n'ont plus vraiment lieu d'être, mais ce mode de communication reste populaire pour interagir, que ce soit avec d'autres personnes ou même des machines. De plus en plus d'entreprises utilisent ce type de messagerie pour échanger avec leurs clients qui sont heureux de ne pas avoir à patienter au téléphone. Il arrive que le premier interlocuteur de certaines entreprises ne soit pas une personne, mais un système qui  répond,  qui oriente vers le service approprié ou qui fait patienter le client jusqu'à ce qu'un préposé continue la conversation. Ces systèmes, originalement appelés *chatterbox*, sont plus couramment appelés des *chat*s ou des *chatbot*s  lorsqu'un des interlocuteurs est un ordinateur.

On peut faire remonter les origines du *chatbot* au chercheur anglais Alan Turing, qui, dans un article paru en 1950, se demandait comment déterminer si une machine pouvait penser. Il avait alors proposé un *jeu d'imitation* impliquant trois personnes: un homme qui peut parfois mentir, une femme qui répond toujours honnêtement et une troisième qui doit déterminer qui est l'homme en posant des questions aux deux autres. Afin de ne pas être influencé par la voix ou l'apparence,  l'interrogateur communique avec les autres par *télétype*. Turing propose ensuite de remplacer l'homme par une machine. Il propose que, si l'interrogateur n'arrive pas à déterminer lequel des interlocuteurs est la machine ou la femme, alors on puisse considérer que la machine *pense*. Turing présente aussi une version *simplifiée* du jeu où l'examinateur pose des questions à un interlocuteur qui tente de déterminer s'il discute avec une personne ou une machine. Si l'examinateur n'arrive pas à deviner, plus souvent qu'au hasard, s'il discute avec une machine ou un humain, alors on considère que la machine *pense*. C'est cette dernière version *simplifiée* qui est plus souvent qualifiée de *Test de Turing*.

La capacité de communiquer avec une machine a regagné en popularité récemment grâce à des systèmes, tels que *ChatGPT*, des chatbots alimentés par de grands modèles de langage. Ces systèmes entraînés sur d'immenses quantités de textes se sont révélés très efficaces à entretenir des conversations sur toutes sortes de sujets, d'autant plus que les humains sont facilement influençables par les beaux discours, surtout lorsque l'interlocuteur est patient et courtois.

Joseph Weizenbaum crée en 1966 Eliza, l’un des tout premiers systèmes de chat et indiscutablement le plus connu. *Eliza* est une référence littéraire à *Eliza Doolittle* dans la pièce *Pygmalion* de George Bernard Shaw. *Eliza* est une servante à qui deux linguistes apprennent à parler comme une personne de la haute société, lui permettant de *bluffer* ceux qui l’entourent. 

*Eliza*, le système, imitait un style de conversation *rogerien, qui consiste à poser* des questions reprenant des fragments de l'énoncé *du patient,* et ce, sans utiliser de connaissances externes. L'article de Weizenbaum décrit l'ensemble de questions préétablies avec des *trous à remplir*, la division de la phrase de l'utilisateur pour les combler, ainsi que la hiérarchie entre les questions.  

Weizenbaum avait développé *Eliza* comme une démonstration illustrant les capacités d'un système pour gérer une structure de données. Il démontait tous les mécanismes du système afin de le démystifier. Or, il a été très surpris de la réaction des usagers qui se laissaient prendre au jeu, certains lui demandant même de sortir quand ils *discutaient* avec Eliza.  Il a par la suite consacré un livre aux implications sociales des systèmes informatiques (Weizenbaum 1976).

 [Elizabot](https://www.masswerk.at/elizabot/) (Landsteiner 2005) permet d'interagir avec une version  web d'un programme qui reprend le script original de Weizenbaum. Eliza a été [reprogrammé maintes fois, et dans plusieurs langages de programmation](https://github.com/jeffshrager/elizagen.org/tree/master/Other_Elizas), souvent en utilisant des *expressions régulières* pour identifier et récupérer certaines parties de l'énoncé.  

La figure suivante montre un extrait de dialogue entre un usager, ce qu'il a tapé apparaît dans les bulles vertes, et le système dont les réponses apparaissent dans des bulles blanches. Ce système, qui peut être essayé [ici](https://www.iro.umontreal.ca/~lapalme/eliza-bete/), est une grande simplification d'Eliza original, mais il permet d'en comprendre le principe. Le programme ajoute un léger délai avant de répondre pour simuler la réflexion...

<img src="./image/Eliza-bete.jpg" alt="Eliza-bete" />

Ce dialogue est le résultat de l'application de règles, chacune étant composée d'un **motif**  et d'une **réponse**, séparés par un deux-points. 

- **motif**:  est une suite d'éléments, une [expression régulière](https://fr.wikipedia.org/wiki/Expression_régulière),  à comparer avec les mots de l'usager, un élément peut être :
  - un mot ou plusieurs mots séparés par une barre verticale; les comparaisons considèrent les lettres minuscules et les majuscules comme équivalentes. 
  
  - un souligné (_) correspondant à un mot quelconque;
  
  - un astérisque (*) correspondant à une suite, possiblement vide, de mots. Si l'astérisque est suivi d'une lettre, alors la chaîne peut être reprise dans la réponse si cette suite y réapparaît.
  
- **réponse**: une suite de mots qui sont retournés tels quels; si un mot est un astérisque suivi d'une lettre, il est remplacé par la valeur correspondante dans l'entrée. S'il y a plusieurs réponses séparées par des barres verticales, le système choisit au hasard une d'entre elles. 

Le calcul d'une réponse suite à une entrée de l'usager procède comme suit: l'entrée est d'abord séparée en une liste de mots qui est comparée aux motifs des règles à partir de la première.  Aussitôt qu'un motif correspond à tous les mots de la liste, la réponse correspondante est retournée. 

Voici quelques détails sur le processus de correspondance pour les règles suivantes:

![Motifs-reponses](./image/Motifs-reponses.jpg)

1. le motif correspond au seul mot: `non`, la quatrième série de bulles illustre l'application de cette règle.
2. le motif correspond au seul mot `bonsoir`, ce serait la règle pour terminer la conversation
3. `_` correspond à une entrée d'un seul mot quelconque, la réponse étant une alternative de trois réponses, une est choisie au hasard pour être retournée.

4.  `*` correspond à une suite de mots quelconque suivie par un des mots *python*, *lisp* ou *javascript*, eux-mêmes suivis possiblement d'autres mots. Cette règle vérifie donc qu'un de ces langages de programmation apparait dans la question de l'usager. Cette règle a été appliquée dans la première série de bulles.

5. Motif semblable au précédent, mais avec un membre de la famille; cette règle a été appliquée dans la troisième série de bulles.

6. La réponse reprend ce que l'usager avait indiqué après les mots *je ne suis pas* en ignorant ce qui précède. Voir la deuxième série de bulles de la figure pour l'application de cette règle.

7. Ce motif *attrape-tout* correspond à une série de mots quelconque provoque une des trois réponses  vagues. C'est une solution de dernier recours lorsqu'aucune autre règle plus spécifique n'a pu être appliquée. Le système réussit donc à répondre toujours quelque chose.

Cet exemple illustre qu'avec seulement quelques règles simplistes, il est possible de créer un système qui semble comprendre et faire engager l'usager. Cet exemple est délibérément simple pour expliquer le principe. Il serait facile à étoffer, mais il est aussi facile à déjouer. Par exemple, si l'usager tape *Je ne suis pas les instructions*, le système répondra par *Pourquoi n'es tu pas les instructions ?* car il ne saisit pas le fait que *suis* dans cette phrase est le verbe *suivre* et non *être*.

[elizabot](https://www.masswerk.at/elizabot/) crée des phrases anglaises grammaticalement acceptables en n'utilisant que de la manipulation de chaînes de caractères avec des expressions régulières. Il faut toutefois utiliser quelques listes de *synonymes* pour tenir compte de variations entre le singulier et le pluriel ( `machines` =>  `machine`), quelques conjugaisons fréquentes (`am` => `are`) ou l'élision `(i'm` => `i am`). Comme l'insertion de chaînes peut amener plusieurs espaces à la suite, elles sont remplacées par une seule.

Créer une version équivalente en français soulève certains défis pour tenir compte des variations de formes des verbes aux différentes personnes et en genre et en nombre pour les noms et les adjectifs. Il faut en tenir compte tant dans l'analyse de l'entrée que dans la sortie. Ce [système](https://github.com/rali-udem/jsRealB/blob/master/demos/Eliza/Eliza_en_fran%C3%A7ais.md) s'adapte au genre de l'interlocuteur, et peut le tutoyer ou le vouvoyer, 

Les chatbots d'entreprise suivent des ensembles de règles à l'intérieur de scénarios préétablis, ils doivent aussi tenir compte du contexte de la conversation: du nom de l'interlocuteur, de son sexe, des informations déjà fournies par l'usager. Ils doivent aussi répondre adéquatement lorsque l'entrée comporte des erreurs d'orthographe. 

Les chatbots récents, à la *ChatGPT*, ne sont plus à base de règles,  ils ont été entrainés à compléter des phrases à partir de gigantesques quantités de données puisées sur internet ou à partir de livres publiés\. Ils peuvent ainsi s'entretenir sur de multiples sujets. Ils ont été conçus pour encourager la conversation, rester polis et éviter de contredire les usagers, ce qui les rend particulièrement addictifs, surtout envers les personnes vulnérables qui considèrent comme vrai tout ce qui vient d'un ordinateur ou d'internet. Il faut plutôt considérer ces systèmes comme une source d'opinion parmi d'autres.

Les amateurs de programmation peuvent télécharger et modifier le programme à partir de [ce répertoire](https://github.com/lapalme/Mini-chatbot).

# Bibliographie

- Landsteiner, N. elizabot, 2005, https://www.masswerk.at/elizabot/ . 
- Lapalme, G.. [Développement d'une version d'Eliza en français](https://github.com/rali-udem/jsRealB/blob/master/demos/Eliza/Eliza_en_français.md), octobre 2024.
- Turing,. A.M., *Computing Machinery and Intelligence*, Mind, Vol. 59, No. 236. (Oct., 1950), pp. 433-460
- Weizenbaum, J.,  *ELIZA - A Computer Program for the Study of Natural Language Communication Between Man and Machine,* CACM, Vol 9, no 1, Jan 1966, p 36-45.
- Weizenbaum, J. *Symmetric List Processor*, CACM, vol 6, no 9, 1963, p 524-536.
- Weizenbaum, J. *Computer Power and Human Reason: From Judgment to Calculation*, W. H. Freeman, 1976, 300p. 

