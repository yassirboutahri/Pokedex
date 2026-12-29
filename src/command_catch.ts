import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]){
    if (args.length !== 1){
        throw new Error("you must provide a pokemon name")
    }
    const name = args[0]
    console.log(`Throwing a Pokeball at ${name}...`);
    
    let pokemon = await state.pokeApi.fetchPokemon(name);

   
    const chance = Math.floor(Math.random() * pokemon.base_experience)
   
    if(chance > 40){
        console.log(`${pokemon.name} escaped!`);
        return;

    }

    console.log(`${pokemon.name} was caught!`);
    state.caughtPokemon[pokemon.name] = pokemon;
    

}