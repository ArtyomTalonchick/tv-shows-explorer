import { getAdminToken } from "../getAdminToken";

describe("getAdminToken", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks whether the token is valid, with the token in X-Admin-Token", async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        await getAdminToken({ token: "secret", signal });

        expect(fetchMock).toHaveBeenCalledWith("/api/admin/token", {
            headers: { "X-Admin-Token": "secret" },
            signal,
        });
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(getAdminToken({ token: "wrong" })).rejects.toThrow("403");
    });
});
