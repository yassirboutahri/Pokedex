import {Cache} from "./pokecach.js"

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(cacheInterval: number) {
      this.cache = new Cache(cacheInterval);
    }
  
    closeCache(){
      this.cache.stopReapLoop()
    }
    
    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        let url = pageURL || `${PokeAPI.baseURL}/location-area`

        if(this.cache.get(url) !== undefined){
          return this.cache.get(url) as ShallowLocations;
        }

        try {
            const respond = await fetch(url)
            
            if(!respond.ok){
                throw new Error(`${respond.status} ${respond.statusText}`)
            }
            
            const locations: ShallowLocations = await respond.json();

            this.cache.add(url, locations);
            
            return locations;

        }catch(e){
            throw new Error(`Error fetching locations: ${(e as Error).message}`);
        }
    }
    
    async fetchLocation(locationName: string): Promise<Location>{

        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    
        if(this.cache.get(locationName) !== undefined){
          return this.cache.get(locationName) as Location;
        }
        
        try {
            const resp = await fetch(url);

            if(!resp.ok){
                throw new Error(`${resp.status} ${resp.statusText}`)
            }
            
            const location:Location = await resp.json();
            this.cache.add(locationName, location)
            return location;
        }catch(e){
            throw new Error(`Error fetching location: '${locationName}': ${(e as Error)}`)
        }
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous : string;
    results: {name: string, url: string}[];
        
}

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};