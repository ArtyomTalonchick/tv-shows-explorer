import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { analyticsStore } from "~/routes/analytics/_stores/analyticsStore/analyticsStore";
import { analytics } from "../analytics";

vi.mock("~/routes/analytics/_stores/analyticsStore/analyticsStore", () => {
    return { analyticsStore: { add: vi.fn(), listSummaries: vi.fn(), listEvents: vi.fn() } };
});

const USER_ID = "3b241101-e2bb-4255-8caf-4136c566a962";
const BEFORE = "kQ2m8xYbT4fN1pLz7cRd";

const event = (at: number): AnalyticsEvent => ({
    name: "pageViewed",
    payload: { path: "/" },
    at,
    sessionId: "6f1c2a7e-3b0d-4c8e-9f2a-1d5e7b9c0a43",
    userId: USER_ID,
    flags: { showCard: "poster", signUp: true, announcement: null },
});

// `count` stored events, the newest first, each document named `e<at>`.
const storedEvents = (count: number) => {
    return Array.from({ length: count }, (_, i) => ({ id: `e${count - i}`, event: event(count - i) }));
};

const open = async (path: string, headers: Record<string, string> = { "X-Admin-Token": "admin-secret" }) => {
    const response = await analytics.request(path, { headers });
    return { status: response.status, body: (await response.json()) as unknown };
};

describe("GET /users/:id/events", () => {
    beforeEach(() => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");
        vi.mocked(analyticsStore.listEvents).mockResolvedValue([]);
    });

    afterEach(() => {
        vi.resetAllMocks();
        vi.unstubAllEnvs();
    });

    it("answers the first 50 events of a user and names the last one as next, asking for one more", async () => {
        const stored = storedEvents(51);
        vi.mocked(analyticsStore.listEvents).mockResolvedValue(stored);

        expect(await open(`/users/${USER_ID}/events`)).toEqual({
            status: 200,
            body: { events: stored.slice(0, 50).map(({ event }) => event), next: "e2" },
        });
        expect(analyticsStore.listEvents).toHaveBeenCalledWith(USER_ID, null, 51);
    });

    it("answers the last page with next null, starting after the event of before", async () => {
        const stored = storedEvents(3);
        vi.mocked(analyticsStore.listEvents).mockResolvedValue(stored);

        expect(await open(`/users/${USER_ID}/events?before=${BEFORE}`)).toEqual({
            status: 200,
            body: { events: stored.map(({ event }) => event), next: null },
        });
        expect(analyticsStore.listEvents).toHaveBeenCalledWith(USER_ID, BEFORE, 51);
    });

    it("answers the events of the guests for anonymous", async () => {
        expect(await open("/users/anonymous/events")).toEqual({ status: 200, body: { events: [], next: null } });
        expect(analyticsStore.listEvents).toHaveBeenCalledWith(null, null, 51);
    });

    it.each([
        { case: "an id that is no UUID", path: "/users/u1/events" },
        { case: "a before that is no document id", path: `/users/${USER_ID}/events?before=e1/x` },
    ])("refuses $case with 400 and reads nothing", async ({ path }) => {
        expect((await open(path)).status).toBe(400);
        expect(analyticsStore.listEvents).not.toHaveBeenCalled();
    });

    it("refuses a request with no token with 403 and reads nothing", async () => {
        expect(await open(`/users/${USER_ID}/events`, {})).toEqual({
            status: 403,
            body: { error: "Send the admin token in X-Admin-Token" },
        });
        expect(analyticsStore.listEvents).not.toHaveBeenCalled();
    });
});
