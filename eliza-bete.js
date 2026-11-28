/**
 * Version très simplifiée d'Eliza
 *      Guy Lapalme <lapalme@iro.umontreal.ca>
 *      Décembre 2026
 */

/**
 * Liste de règles, chaque règle étant une liste de deux listes.
 *  - motif: liste d'éléments, un élément peut être
 *     - mot ou plusieurs mots séparés par |
 *     - "_" : correspond à un mot quelconque
 *     - "*X": correspond à une liste de mots, X est un identificateur optionnel
 *             si X est présent la liste de mots correspondant peut être reprise dans la réponse
 *  - réponse: liste de chaînes
 *
 * @type {[[[string],[string]]]}
 */
const patrons = [
    [["non"], ["Tu es bien négatif"]],
    [["bonsoir"],["Merci, à la prochaine!"]],   
    [["_"],   ["C'est un peu court",
               "Tu n'es pas bavard",
               "Tu m'en diras tant"]],
    [["*","python|lisp|javascript","*"], ["Alors tu sais programmer"]],
    [["*","mère|père|frère|soeur","*"],  ["Dis-m'en plus sur ta famille"]],
    [["*","je","ne","suis","pas","*X"],      ["Pourquoi n'es tu pas *X ?"]],
    [["*"],      ["Je ne te suis pas très bien",
                  "Ça alors",
                  "C'est intéressant, continue"]]
]


/**
 * Retourner un élément d'une liste au hasard
 * @param {[string]} elems 
 * @returns {string} 
 */
function hasard(elems){
    if (elems.length==1) return elems[0]
    return elems[Math.floor(Math.random()*elems.length)]
}

/**
 * Trouver la première règle qui correspond à l'entrée
 * et calculer la réponse correspondante
 * @param {string} entree 
 * @returns 
 */
function repondre(entree){
    const tokens = entree.split(/[^\p{sc=Latin}']/u) 
    for (let i=0;i<patrons.length;i++){
        const [patron,reponses] = patrons[i]
        const match = apparier(patron,tokens)
        if (match !== null){
            // console.log(patron,"=>",match)
            const reponse = hasard(reponses)
            if (Object.keys(match).length==0)
                return reponse
            else // match avec variables
                return reponse.replace(/[*_]\w+/,m=>match[m])
        }
    }
    return "Ce message n'aurait jamais dû s'afficher!"
}    

/**
 * Vérifier si deux mots correspondent
 * @param {string} mot à chercher indépendamment de la casse 
 * @param {string} mots (cible),  s'il y a des alternative, chercher si mot est l'une d'elles
 * @returns 
 */
function matchMot(mot,mots){
    mot = mot.toLowerCase()
    if (mots.indexOf("|")<0) return mots==mot
    return mots.split("|").some(m=>m==mot)
}


/**
 * Matcher deux listes de chaines: motif et entree
 * dans motif
 *   "_" : un mot quelconque,"_X": un mot qu'on va retourner en résultat
 *   "*": plusieurs mots", *X": plusieurs mots retournés en résultat
 *   "mot": mot exact
 *  retourne null si pas de match, sinon {v: chaine matchée}
 * 
 * @param {[string]} motif 
 * @param {[string]} entree 
 * @returns null si pas de match, sinon {v: chaine matchée}
 */
function apparier(motif,entree){
    let i=0; // index dans patron
    let j=0; // index dans entrée
    let match = {} // résultat
    while (i<motif.length){
        const p = motif[i];
        if (p.startsWith("_")){  // un seul mot
            if (j>=entree.length) return null
            if (p.length>1){
                match[p]=entree[j]
            }
            i++,j++;
        } else if (p.startsWith("*")){ // plusieurs mots
            let es;
            if (i==motif.length-1){ // dernier mot du patron, on matche le reste de l'entrée
                es = entree.slice(i).join(" ") // combine tous les mots
                j=entree.length;
            } else {// on se fie que ce qui suit est un vrai mot...
                const target=motif[i+1]
                let k;
                for (k=j+1;k<entree.length;k++){
                    if (matchMot(entree[k],target)){
                        es = entree.slice(j+1,k).join(" ")
                        j=k;
                        break;
                    }
                }
                if (k==entree.length) return null
            }
            if (p.length>1){
                match[p]=es   
            }
            i++;
        } else if (j<entree.length && matchMot(entree[j],p)){
            i++;j++
        } else
            return null
    }
    // vérifier qu'on a bien matché tous les mots de l'entrée
    return j==entree.length ? match : null
}

export {repondre,patrons}