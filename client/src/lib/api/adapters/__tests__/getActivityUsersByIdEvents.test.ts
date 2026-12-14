import type { ActivityEventsPage } from "@tv-shows-explorer/shared";
import { getActivityUsersByIdEvents } from "../getActivityUsersByIdEvents";

const ANSWER: ActivityEventsPage = {
    events: [
        {
            name: "contextChanged",
            payload: { path: "/" },
            at: 1000,
            sessionId: "3f2a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f",
            userId: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a",
            guest: true,
        },
    ],
    next: null,
};

describe("getActivityUsersByIdEvents", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks for the events of the user with the token in X-Admin-Token, and answers them", async () => {
        const fetchMock = vi.fn().mockResolvedValue(Response.json(ANSWER));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        const answer = await getActivityUsersByIdEvents({ id: "g1", token: "secret", before: null, signal });

        expect(fetchMock).toHaveBeenCalledWith("/api/activity/users/g1/events", {
            headers: { "X-Admin-Token": "secret" },
            signal,
        });
        expect(answer).toEqual(ANSWER);
    });

    it("asks for the events before the one given", async () => {
        const fetchMock = vi.fn().mockResolvedValue(Response.json(ANSWER));
        vi.stubGlobal("fetch", fetchMock);

        await getActivityUsersByIdEvents({ id: "g1", token: "secret", before: "e50" });

        expect(fetchMock).toHaveBeenCalledWith("/api/activity/users/g1/events?before=e50", {
            headers: { "X-Admin-Token": "secret" },
            signal: undefined,
        });
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(getActivityUsersByIdEvents({ id: "g1", token: "wrong", before: null })).rejects.toThrow("403");
    });
});
