import { z } from "zod";
import { configureApiSession } from "../session/configureApiSession";
import { requestApi } from "../requestApi";

describe("requestApi", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks the path on the app's server and returns the answer as its schema reads it", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 1, extra: "dropped" })));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        await expect(requestApi("/items/1", z.object({ id: z.number() }), { signal })).resolves.toEqual({ id: 1 });
        expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/api/items/1", { signal });
    });

    it.each([
        [{ q: "doctor who & co", page: 2 }, "/api/items?q=doctor+who+%26+co&page=2"],
        [{ q: "dark", genre: null }, "/api/items?q=dark"],
        [{ genre: null }, "/api/items"],
    ])("puts the fields of the query %j that have a value into the address", async (query, url) => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 1 })));
        vi.stubGlobal("fetch", fetchMock);

        await requestApi("/items", z.object({ id: z.number() }), { query });
        expect(fetchMock).toHaveBeenCalledExactlyOnceWith(url, {});
    });

    it.each([
        ["with the access token, as the user", true, "Bearer access"],
        ["with no token, as anyone", false, null],
    ])("sends a request %s", async (_case, withSession, authorization) => {
        configureApiSession({ getAccessToken: () => "access", refreshSession: async () => {} });
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 1 })));
        vi.stubGlobal("fetch", fetchMock);

        await requestApi("/items/1", z.object({ id: z.number() }), { withSession });
        const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(new Headers(init.headers).get("Authorization")).toBe(authorization);
    });
});
