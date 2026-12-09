import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { analyticsStore } from "~/routes/analytics/postAnalyticsEvents/_stores/analyticsStore/analyticsStore";
import { recordEvents } from "../recordEvents";

vi.mock("~/routes/analytics/postAnalyticsEvents/_stores/analyticsStore/analyticsStore", () => {
    return { analyticsStore: { add: vi.fn() } };
});

const ANNA = "9a7b5c3d-1e2f-4a6b-8c0d-2e4f6a8b0c1d";

const event = (at: number, userId: string | null): AnalyticsEvent => ({
    name: "pageViewed",
    payload: { path: "/" },
    at,
    sessionId: "6f1c2a7e-3b0d-4c8e-9f2a-1d5e7b9c0a43",
    userId,
    flags: { showCard: "poster", signUp: true, announcement: null },
});

describe("recordEvents", () => {
    afterEach(() => {
        vi.resetAllMocks();
    });

    it("stores the events and adds them to the summary of their user, the latest as the last activity", async () => {
        const events = [event(300, ANNA), event(100, ANNA), event(200, ANNA)];

        await recordEvents(events);

        expect(analyticsStore.add).toHaveBeenCalledWith(events, [{ userKey: ANNA, count: 3, lastAt: 300 }]);
    });

    it("counts the events of guests to the anonymous group, apart from the user's", async () => {
        const events = [event(100, null), event(200, null), event(300, ANNA)];

        await recordEvents(events);

        expect(analyticsStore.add).toHaveBeenCalledWith(events, [
            { userKey: "anonymous", count: 2, lastAt: 200 },
            { userKey: ANNA, count: 1, lastAt: 300 },
        ]);
    });
});
