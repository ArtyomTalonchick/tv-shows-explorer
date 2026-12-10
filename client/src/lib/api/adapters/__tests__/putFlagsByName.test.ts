import { putFlagsByName } from "../putFlagsByName";

describe("putFlagsByName", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the value as JSON to the flag's path, with the token in X-Admin-Token", async () => {
        const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);

        await putFlagsByName({ name: "showCard", value: "backdrop", token: "secret" });

        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        const headers = new Headers(init.headers);
        expect(url).toBe("/api/flags/showCard");
        expect(init.method).toBe("PUT");
        expect(init.body).toBe('{"value":"backdrop"}');
        expect(headers.get("Content-Type")).toBe("application/json");
        expect(headers.get("X-Admin-Token")).toBe("secret");
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(putFlagsByName({ name: "signUp", value: false, token: "wrong" })).rejects.toThrow("403");
    });
});
