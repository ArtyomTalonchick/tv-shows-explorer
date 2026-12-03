import { deleteFavoritesById } from "../deleteFavoritesById";

describe("deleteFavoritesById", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("removes the show by its id, as the user", async () => {
        const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);

        await expect(deleteFavoritesById({ id: 17861, accessToken: "access" })).resolves.toBeUndefined();
        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe("/api/favorites/17861");
        expect(init.method).toBe("DELETE");
        expect(new Headers(init.headers).get("Authorization")).toBe("Bearer access");
    });

    it("rejects when the server fails", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => new Response(null, { status: 502 })),
        );

        await expect(deleteFavoritesById({ id: 17861, accessToken: "access" })).rejects.toThrow("502");
    });
});
