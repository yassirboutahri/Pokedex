import { stat } from "node:fs";
import { State } from "./state.js";

export async function commandMapForward(state: State){
    
    const locations = await state.pokeApi.fetchLocations(state.nextLocationsURL);

    state.nextLocationsURL = locations.next
    state.prevLocationsURL = locations.previous

    for(let location of locations.results){
        console.log(location.name)
        
    }
}

export async function commandMapBack(state: State) {
    if (!state.prevLocationsURL){
        throw new Error("you are on the first page");
    }
    let locations = await state.pokeApi.fetchLocations(state.prevLocationsURL)
    
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    
    for(let location of locations.results){
        console.log(location.name);

    }
    
}