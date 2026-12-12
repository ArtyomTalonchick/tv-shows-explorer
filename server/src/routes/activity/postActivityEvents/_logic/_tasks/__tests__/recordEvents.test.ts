import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { activityStore } from "~/routes/activity/_stores/activityStore/activityStore";
import { recordEvents } from "../recordEvents";

vi.mock("~/routes/activity/_stores/activityStore/activityStore", () => {
    return { activityStore: { add: vi.fn() } };
});

const ANNA = "9a7b5c3d-1e2f-4a6b-8c0d-2e4f6a8b0c1d";
const GUEST = "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a";

const event = (at: number, userId: string, guest = false): ActivityEvent => ({
    name: "contextChanged",
    payload: { path: "/" },
    at,
    sessionId: "6f1c2a7e-3b0d-4c8e-9f2a-1d5e7b9c0a43",
    userId,
    guest,
});

describe("recordEvents", () => {
    afterEach(() => {
        vi.resetAllMocks();
    });

    it("stores the events and adds them to the summary of their user, the latest as the last activity", async () => {
        const events = [event(300, ANNA), event(100, ANNA), event(200, ANNA)];

        await recordEvents(events);

        expect(activityStore.add).toHaveBeenCalledWith(events, [
            { userKey: ANNA, guest: false, count: 3, lastAt: 300 },
        ]);
    });

    it("counts the events of a guest who signed in midway to the guest, marked, and to the user", async () => {
        const events = [event(100, GUEST, true), event(200, GUEST, true), event(300, ANNA)];

        await recordEvents(events);

        expect(activityStore.add).toHaveBeenCalledWith(events, [
            { userKey: GUEST, guest: true, count: 2, lastAt: 200 },
            { userKey: ANNA, guest: false, count: 1, lastAt: 300 },
        ]);
    });
});
