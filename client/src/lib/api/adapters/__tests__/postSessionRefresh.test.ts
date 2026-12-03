import { HttpError, type SessionResponse } from "@tv-shows-explorer/shared";
import { postSessionRefresh } from "../postSessionRefresh";

const FRESH: SessionResponse = {
    accessToken: "new-access",
    refreshToken: "new-refresh",
    user: { id: "u1", email: "anna@example.com" },
};

describe("postSessionRefresh", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the refresh token as JSON and returns the new session", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify(FRESH)));
        vi.stubGlobal("fetch", fetchMock);

        await expect(postSessionRefresh({ refreshToken: "old-refresh" })).resolves.toEqual(FRESH);
        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe("/api/session/refresh");
        expect(init.method).toBe("POST");
        expect(init.body).toBe('{"refreshToken":"old-refresh"}');
    });

    it("rejects when the server refuses the token", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => new Response(JSON.stringify({}), { status: 401 })),
        );

        await expect(postSessionRefresh({ refreshToken: "old-refresh" })).rejects.toEqual(new HttpError(401));
    });
});
