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
