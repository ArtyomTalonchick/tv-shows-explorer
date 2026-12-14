import type { ActivityEvent, ActivityEventsPage } from "@tv-shows-explorer/shared";
import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    getEarlierStatus,
    getEvents,
    getHistoryRequest,
    getNext,
    setEarlierStatusInStore,
    setHistoryInStore,
    setHistoryStatusInStore,
    setShownIdInStore,
} from "~/stores/activityHistoryStore";
import { setTokenInStore } from "~/stores/adminStore";
import { loadEarlierEvents } from "../loadEarlierEvents";

vi.mock("~/lib/api", () => ({ getActivityUsersByIdEvents: vi.fn() }));

const eventAt = (at: number): ActivityEvent => ({
    name: "contextChanged",
    payload: { path: "/" },
    at,
    sessionId: "3f2a6c1e-8b4d-4e2a-9c7f-1a2b3c4d5e6f",
    userId: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a",
    guest: true,
});

const SHOWN = eventAt(2000);
const EARLIER: ActivityEventsPage = { events: [eventAt(1000)], next: null };

describe("loadEarlierEvents", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        setTokenInStore("secret");
        setHistoryStatusInStore("loaded");
        setEarlierStatusInStore("idle");
        setHistoryInStore("g1", { events: [SHOWN], next: "e1" });
        setShownIdInStore("g1");
    });

    it("is loading while the request runs, and puts the earlier events after the ones shown", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValue(EARLIER);

        const loading = loadEarlierEvents("g1");
        expect(getEarlierStatus()).toBe("loading");
        await loading;

        expect(getActivityUsersByIdEvents).toHaveBeenCalledWith({
            id: "g1",
            token: "secret",
            before: "e1",
            signal: expect.any(AbortSignal),
        });
        expect(getEvents()).toEqual([SHOWN, ...EARLIER.events]);
        expect(getNext()).toBeNull();
        expect(getEarlierStatus()).toBe("idle");
        expect(getHistoryRequest()).toBeNull();
    });

    it("keeps the events shown when the request fails", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockRejectedValue(new TypeError("Failed to fetch"));

        await loadEarlierEvents("g1");

        expect(getEvents()).toEqual([SHOWN]);
        expect(getNext()).toBe("e1");
        expect(getEarlierStatus()).toBe("failed");
    });

    it("asks again after a failure", async () => {
        setEarlierStatusInStore("failed");
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValue(EARLIER);

        await loadEarlierEvents("g1");

        expect(getEvents()).toEqual([SHOWN, ...EARLIER.events]);
    });

    it.each([
        ["the first event is shown", (): void => setHistoryInStore("g1", { events: [SHOWN], next: null })],
        ["the first page is not shown", (): void => setHistoryStatusInStore("loading")],
        ["the earlier events are on their way", (): void => setEarlierStatusInStore("loading")],
    ])("asks for nothing when %s", async (_, arrange) => {
        arrange();

        await loadEarlierEvents("g1");

        expect(getActivityUsersByIdEvents).not.toHaveBeenCalled();
    });
});
