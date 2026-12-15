import type { ShowsPage } from "@tv-shows-explorer/shared";
import { listGenreChips } from "../listGenreChips";

const page = {
    found: 5,
    genres: [
        { genre: "Drama", count: 3 },
        { genre: "Comedy", count: 2 },
    ],
} as ShowsPage;

describe("listGenreChips", () => {
    it("puts «All» with every found show first, then the genres", () => {
        expect(listGenreChips(page)).toEqual([
            { key: "", props: { genre: null, count: 5 } },
            { key: "Drama", props: { genre: "Drama", count: 3 } },
            { key: "Comedy", props: { genre: "Comedy", count: 2 } },
        ]);
    });

    it("leaves «All» alone with no page", () => {
        expect(listGenreChips(null)).toEqual([{ key: "", props: { genre: null, count: 0 } }]);
    });
});
