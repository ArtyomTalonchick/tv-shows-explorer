import type { AnalyticsEventsPage } from "@tv-shows-explorer/shared";
import { getAnalyticsUsersByIdEvents } from "../getAnalyticsUsersByIdEvents";

const ANSWER: AnalyticsEventsPage = {
    events: [
        {
            name: "pageViewed",
            payload: { path: "/" },
            at: 1000,
            sessionId: "3f2a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f",
            userId: null,
            flags: { showCard: "poster", signUp: true, announcement: null },
        },
    ],
    next: null,
};

describe("getAnalyticsUsersByIdEvents", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks for the events of the user with the token in X-Admin-Token, and answers them", async () => {
        const fetchMock = vi.fn().mockResolvedValue(Response.json(ANSWER));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        const answer = await getAnalyticsUsersByIdEvents({ id: "anonymous", token: "secret", signal });

        expect(fetchMock).toHaveBeenCalledWith("/api/analytics/users/anonymous/events", {
            headers: { "X-Admin-Token": "secret" },
            signal,
        });
        expect(answer).toEqual(ANSWER);
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(getAnalyticsUsersByIdEvents({ id: "anonymous", token: "wrong" })).rejects.toThrow("403");
    });
});
