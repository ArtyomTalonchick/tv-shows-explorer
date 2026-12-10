import { deleteFlagsByName } from "../deleteFlagsByName";

describe("deleteFlagsByName", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends a DELETE to the flag's path, with the token in X-Admin-Token", async () => {
        const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);

        await deleteFlagsByName({ name: "showCard", token: "secret" });

        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        const headers = new Headers(init.headers);
        expect(url).toBe("/api/flags/showCard");
        expect(init.method).toBe("DELETE");
        expect(init.body).toBeUndefined();
        expect(headers.get("X-Admin-Token")).toBe("secret");
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(deleteFlagsByName({ name: "signUp", token: "wrong" })).rejects.toThrow("403");
    });
});
