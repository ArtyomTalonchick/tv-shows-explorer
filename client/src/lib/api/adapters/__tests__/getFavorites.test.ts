import type { Favorite } from "@tv-shows-explorer/shared";
import { configureApiSession } from "~/lib/api";
import { getFavorites } from "../getFavorites";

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

describe("getFavorites", () => {
    beforeEach(() => {
        configureApiSession({ getAccessToken: () => "access", refreshSession: async () => {} });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks for the list as the user, with the signal, and returns the answer", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify([DARK])));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        await expect(getFavorites({ signal })).resolves.toEqual([DARK]);
        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe("/api/favorites");
        expect(init.signal).toBe(signal);
        expect(new Headers(init.headers).get("Authorization")).toBe("Bearer access");
    });

    it("rejects when the server fails", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => new Response(null, { status: 502 })),
        );

        await expect(getFavorites({})).rejects.toThrow("502");
    });
});
