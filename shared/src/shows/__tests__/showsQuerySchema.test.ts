import { showsQuerySchema } from "../showsQuerySchema";

describe("showsQuerySchema", () => {
    it("reads the trimmed query, the genre, the page and the page size", () => {
        expect(showsQuerySchema.parse({ q: " dark ", genre: "Drama", page: "2", perPage: "4" })).toEqual({
            query: "dark",
            genre: "Drama",
            page: 2,
            perPage: 4,
        });
    });

    it("takes no genre, page 1 and 3 shows a page when they are left out or empty", () => {
        const fallback = { query: "dark", genre: null, page: 1, perPage: 3 };
        expect(showsQuerySchema.parse({ q: "dark" })).toEqual(fallback);
        expect(showsQuerySchema.parse({ q: "dark", genre: "" })).toEqual(fallback);
    });

    it("refuses a missing or blank query", () => {
        expect(showsQuerySchema.safeParse({}).success).toBe(false);
        expect(showsQuerySchema.safeParse({ q: "   " }).success).toBe(false);
    });

    it.each(["0", "-1", "1.5", "01", "two", ""])("refuses the page %j", (page) => {
        expect(showsQuerySchema.safeParse({ q: "dark", page }).success).toBe(false);
    });

    it.each(["0", "-1", "1.5", "04", "four", ""])("refuses the page size %j", (perPage) => {
        expect(showsQuerySchema.safeParse({ q: "dark", perPage }).success).toBe(false);
    });
});
