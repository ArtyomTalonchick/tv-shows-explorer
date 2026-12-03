import { z } from "zod";
import { getShows } from "../getShows";

// An answer with no shows found.
const EMPTY = { shows: [], genres: [], found: 0, genre: null, total: 0, page: 1, perPage: 3 };

const respond = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe("getShows", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks the server for the encoded query, the page, the page size and the genre, with the signal", async () => {
        const answer = { ...EMPTY, genre: "Science-Fiction", page: 2 };
        const fetchMock = respond(answer);
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        const result = await getShows({
            query: "doctor who & co",
            genre: "Science-Fiction",
            page: 2,
            perPage: 4,
            signal,
        });

        expect(result).toEqual(answer);
        expect(fetchMock).toHaveBeenCalledWith(
            "/api/shows?q=doctor+who+%26+co&page=2&perPage=4&genre=Science-Fiction",
            {
                signal,
            },
        );
    });

    it("leaves the genre out when there is none", async () => {
        const fetchMock = respond(EMPTY);
        vi.stubGlobal("fetch", fetchMock);

        await getShows({ query: "dark", genre: null, page: 1, perPage: 3 });

        expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/shows?q=dark&page=1&perPage=3");
    });

    it("rejects an answer of a wrong shape", async () => {
        vi.stubGlobal("fetch", respond({}));

        await expect(getShows({ query: "dark", genre: null, page: 1, perPage: 3 })).rejects.toBeInstanceOf(z.ZodError);
    });

    it("rejects when the request fails", async () => {
        vi.stubGlobal("fetch", respond({ error: "TVmaze did not answer" }, 502));

        await expect(getShows({ query: "dark", genre: null, page: 1, perPage: 3 })).rejects.toThrow("502");
    });
});
