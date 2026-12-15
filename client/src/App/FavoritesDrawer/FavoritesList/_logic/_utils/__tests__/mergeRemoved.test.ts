import type { Favorite } from "@tv-shows-explorer/shared";
import { mergeRemoved } from "../mergeRemoved";

const favorite = (id: number, addedAt: number): Favorite => ({
    id,
    name: `Show ${id}`,
    genres: [],
    premiered: null,
    ended: null,
    image: null,
    url: `https://www.tvmaze.com/shows/${id}`,
    addedAt,
});

describe("mergeRemoved", () => {
    it("puts each removed show back in its place, the newest first", () => {
        const merged = mergeRemoved([favorite(1, 300), favorite(3, 100)], [favorite(2, 200)]);
        expect(merged.map(({ id }) => id)).toEqual([1, 2, 3]);
    });

    it("lists a show put back once", () => {
        const merged = mergeRemoved([favorite(1, 300)], [favorite(1, 300)]);
        expect(merged.map(({ id }) => id)).toEqual([1]);
    });
});
