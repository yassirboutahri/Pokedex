import { State } from "./state.js";

export async function commandPokedex(state: State) {
    if(state.caughtPokemon){
        for (let pokemonName in state.caughtPokemon){
            console.log(` - ${state.caughtPokemon[pokemonName].name}`)
        }
    }
}