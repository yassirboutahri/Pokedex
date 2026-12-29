import { State } from "./state.js";

export async function commandInspect(state: State,pokemonName: string) {
    if(!state.caughtPokemon[pokemonName]){
        console.log("you have not caught that pokemon");
    }else {
        console.log(`Name: ${state.caughtPokemon[pokemonName].name}`)
        console.log(`Height: ${state.caughtPokemon[pokemonName].height}`)
        console.log(`Weight: ${state.caughtPokemon[pokemonName].weight}`)
        console.log("Stats: ")
        for(let obj of state.caughtPokemon[pokemonName].stats){
            console.log(` - ${obj.stat.name}: ${obj.base_stat}`)
        }
        console.log("Types: ")
        for(let obj of state.caughtPokemon[pokemonName].types){
            console.log(` - ${obj.type.name}`)
        }
    }

    
}