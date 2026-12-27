import { expect, test } from "vitest";
import { Cache } from "./pokecach.js";


test("stores values under separate keys and replaces an existing value", () => {
    const cache = new Cache()
    cache.add("first", { name: "original" });
    cache.add("second", 0);
    cache.add("first", { name: "updated" });;

    expect(cache.get<{name: string}>("first")).toEqual({name: "updated"});
    expect(cache.get<number>("second")).toBe(0);
    expect(cache.get("missing")).toBeUndefined();
})
    
