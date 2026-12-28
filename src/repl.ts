import { getCommand } from "./commands.js";
import { State } from "./state.js";


export function cleanInput(input:string):string[]{
   return input
   .toLowerCase()
   .trim()
   .split(" ")
   .filter((word) => word !== "");
}

export async function startREPL(state: State){
  const rl = state.readline;
  
    rl.prompt();
    rl.on("line", async (input:string) => {
      const arrOfWords = cleanInput(input);

      if(arrOfWords.length === 0){
         rl.prompt();
         return;
      }

      const commandName = arrOfWords[0]
      const args = arrOfWords.slice(1)
      const commands = getCommand()
      const cmd = commands[commandName]
      
      if(!cmd){
        console.log(`Unknown command: "${commandName}" Type help for a list of commands.`)
        rl.prompt()
        return;
      }
    
    try {
      await cmd.callback(state, ...args)
    } catch (e) {
      console.log((e as Error).message)
    }
    rl.prompt()
    })
}

