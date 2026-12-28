import { chai, expect, test } from "vitest";
import { Cache } from "./pokecach.js";


test("stores values under separate keys and replaces an existing value", () => {
    const cache = new Cache(60000);
    try {
        cache.add("first", { name: "original" });
        cache.add("second", 0);
        cache.add("first", { name: "updated" });
        expect(cache.get<{name: string}>("first")).toEqual({name: "updated"});
        expect(cache.get<number>("second")).toBe(0);
        expect(cache.get("missing")).toBeUndefined();
    } finally {
        cache.stopReapLoop()
    }
})
    
test("Test that fresh entries stay available and old entries are eventually removed.", async () => {
    const cache = new Cache(20);
    try{
    cache.add("first", {name:"original"});
    expect(cache.get<{name: string}>("first")).toEqual({name: "original"});

    await expect.poll(() => cache.get("first")).toBeUndefined();   
    } finally {
        cache.stopReapLoop();
    }
})

test("stop the clean up timer", async () => {
    const cache = new Cache(20);
    cache.stopReapLoop()
    cache.add("page", "locations");

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(cache.get("page")).toBe("locations");
})