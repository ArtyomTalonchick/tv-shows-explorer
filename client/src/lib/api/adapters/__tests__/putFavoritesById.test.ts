import type { Favorite } from "@tv-shows-explorer/shared";
import { configureApiSession } from "~/lib/api";
import { putFavoritesById } from "../putFavoritesById";

const DARK: Favorite = {
    id: 17861,
    name: "Dark",
    genres: ["Drama"],
    premiered: "2017-12-01",
    ended: "2020-06-27",
    image: null,
    url: "https://www.tvmaze.com/shows/17861/dark",
    addedAt: 1763300000000,
};

describe("putFavoritesById", () => {
    beforeEach(() => {
        configureApiSession({ getAccessToken: () => "access", refreshSession: async () => {} });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the show's id and its addedAt as JSON, as the user, and returns the added favourite", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify(DARK)));
        vi.stubGlobal("fetch", fetchMock);

        await expect(putFavoritesById({ id: 17861, addedAt: DARK.addedAt })).resolves.toEqual(DARK);
        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        const headers = new Headers(init.headers);
        expect(url).toBe("/api/favorites/17861");
        expect(init.method).toBe("PUT");
        expect(init.body).toBe('{"addedAt":1763300000000}');
        expect(headers.get("Content-Type")).toBe("application/json");
        expect(headers.get("Authorization")).toBe("Bearer access");
    });
});
