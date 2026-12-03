import { HttpError, type SessionResponse } from "@tv-shows-explorer/shared";
import { getFavorites } from "~/lib/api";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { fetchAsUser } from "../fetchAsUser";

const KEPT: SessionResponse = {
    accessToken: "old-access",
    refreshToken: "old-refresh",
    user: { id: "u1", email: "anna@example.com" },
};

const FRESH: SessionResponse = { ...KEPT, accessToken: "new-access", refreshToken: "new-refresh" };

// The request the tests send as the user: the list of their favourites.
const askFavorites = (accessToken: string | null) => getFavorites({ accessToken });

const answer = (status: number, body: unknown): Response => new Response(JSON.stringify(body), { status });

// The `Authorization` header of each request the mock was called with, and its URL.
const sent = (fetchMock: ReturnType<typeof vi.fn>): [string, string | null][] =>
    fetchMock.mock.calls.map(([url, init]) => [
        url as string,
        new Headers((init as RequestInit).headers).get("Authorization"),
    ]);

describe("fetchAsUser", () => {
    beforeEach(() => {
        sessionStore.setState(KEPT);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the request with the kept access token", async () => {
        const fetchMock = vi.fn(async () => answer(200, []));
        vi.stubGlobal("fetch", fetchMock);

        expect(await fetchAsUser(askFavorites)).toEqual([]);

        expect(sent(fetchMock)).toEqual([["/api/favorites", "Bearer old-access"]]);
    });

    it("sends no token for a guest", async () => {
        sessionStore.setState(NO_SESSION);
        const fetchMock = vi.fn(async () => answer(200, []));
        vi.stubGlobal("fetch", fetchMock);

        await fetchAsUser(askFavorites);

        expect(sent(fetchMock)).toEqual([["/api/favorites", null]]);
    });

    it("refreshes the session once on a 401 and repeats the request with the new token", async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(answer(401, {}))
            .mockResolvedValueOnce(answer(200, FRESH))
            .mockResolvedValueOnce(answer(200, []));
        vi.stubGlobal("fetch", fetchMock);

        expect(await fetchAsUser(askFavorites)).toEqual([]);

        expect(sent(fetchMock)).toEqual([
            ["/api/favorites", "Bearer old-access"],
            ["/api/session/refresh", null],
            ["/api/favorites", "Bearer new-access"],
        ]);
        expect(sessionStore.getState()).toEqual(FRESH);
    });

    it("leaves the 401 to the caller and makes the user a guest when the refresh is refused", async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce(answer(401, {})).mockResolvedValueOnce(answer(401, {}));
        vi.stubGlobal("fetch", fetchMock);

        await expect(fetchAsUser(askFavorites)).rejects.toEqual(new HttpError(401));

        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(sessionStore.getState()).toEqual(NO_SESSION);
    });

    it("does not repeat a request when the refresh fails", async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce(answer(401, {})).mockResolvedValueOnce(answer(503, {}));
        vi.stubGlobal("fetch", fetchMock);

        await expect(fetchAsUser(askFavorites)).rejects.toEqual(new HttpError(401));

        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(sessionStore.getState()).toEqual(KEPT);
    });

    it("rejects any other error at once, with no refresh", async () => {
        const fetchMock = vi.fn(async () => answer(502, {}));
        vi.stubGlobal("fetch", fetchMock);

        await expect(fetchAsUser(askFavorites)).rejects.toEqual(new HttpError(502));

        expect(fetchMock).toHaveBeenCalledTimes(1);
    });
});
