import { getFlagsToken } from "../getFlagsToken";

describe("getFlagsToken", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks whether the token is valid, with the token in X-Admin-Token", async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        await getFlagsToken({ token: "secret", signal });

        expect(fetchMock).toHaveBeenCalledWith("/api/flags/token", {
            headers: { "X-Admin-Token": "secret" },
            signal,
        });
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(getFlagsToken({ token: "wrong" })).rejects.toThrow("403");
    });
});
