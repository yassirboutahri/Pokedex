import { createInterface, type Interface } from "node:readline";
import { getCommand } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { Cache } from "./pokecach.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
    readline: Interface;
    commands: Record<string,CLICommand>;
    pokeApi: PokeAPI;
    nextLocationsURL: string, 
    prevLocationsURL:string, 
    caughtPokemon: Record<string, Pokemon>;
}

export function initState(cacheInterval: number){
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex > "
    })
    return {
      readline: rl,
      commands: getCommand(),
      pokeApi: new PokeAPI(cacheInterval),
      nextLocationsURL: "",
      prevLocationsURL: "", 
      caughtPokemon: {},
    }
}