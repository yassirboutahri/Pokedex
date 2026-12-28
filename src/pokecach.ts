export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>();
    #interval;
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;

    constructor(interval:number){
        this.#interval = interval
        this.#startReapLoop()
    }

    #reap(){
        for(let [key, entry] of this.#cache){
            if (Date.now() - entry.createdAt > this.#interval){
                this.#cache.delete(key);
            }
        }
    }
    
    stopReapLoop(){
        if(this.#reapIntervalId){
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
        }
    }
    
    add<T>(key:string, val: T){
        const cacheEntry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val,
        }
        this.#cache.set(key, cacheEntry);            
    }
    
    get<T>(key:string): T | undefined {
        const entry = this.#cache.get(key)

        if(entry !== undefined){
            return entry.val as T;
        }
        return undefined;
    }

    #startReapLoop(){
        this.#reapIntervalId = setInterval(() => {
            this.#reap()
        }, this.#interval)
    }
    
}
type CacheEntry<T> = {
    createdAt :number;
    val: T;
}