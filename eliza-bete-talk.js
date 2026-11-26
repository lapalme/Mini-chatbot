import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import {repondre} from "./eliza-bete.js"

const rl = readline.createInterface({ input, output });
const invite = "\n> "

async function discussion(){
    let prompt = "Ici Eliza-bête\nOui, tu pouvez tout me dire"+invite;
    while(true) {
        let entree = await rl.question(prompt);
        if (entree==null || entree=="bonsoir"){// dernière question
            console.log("Merci, à la prochaine") 
            rl.close()
            break;
        }
        prompt = repondre(entree)+invite
    }
}

discussion()