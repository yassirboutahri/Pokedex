import { State } from "./state.js";

export async function commandExplore(state:State, ...args:string[]){
    if(args.length !== 1){
        throw new Error("you must provide a location name");
    }
    const location = args[0]
    const loc = await state.pokeApi.fetchLocation(location);
    console.log(`Exploring ${location}...`)
    
    if(loc){
        console.log(`Found Pokemon:`)
        for(let i of loc.pokemon_encounters){
            console.log(` - ${i.pokemon.name}`)
            
        }
    }


}