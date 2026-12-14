import type { ActivityEventsPage } from "@tv-shows-explorer/shared";
import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    clearHistoriesInStore,
    getEarlierStatus,
    getEvents,
    getHistoryById,
    getHistoryStatus,
    getNext,
    getShownId,
    setEarlierStatusInStore,
    setHistoriesTokenInStore,
    setHistoryStatusInStore,
    setShownIdInStore,
} from "~/stores/activityHistoryStore";
import { ensureUserHistory } from "../ensureUserHistory";

vi.mock("~/lib/api", () => ({ getActivityUsersByIdEvents: vi.fn() }));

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
    next: "e1",
};

const OTHER: ActivityEventsPage = { events: [], next: null };

type AnswerOnlyAbortParams = {
    signal?: AbortSignal;
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: AnswerOnlyAbortParams): Promise<ActivityEventsPage> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("ensureUserHistory", () => {
    beforeEach(() => {
        vi.mocked(getActivityUsersByIdEvents).mockReset();
        setHistoryStatusInStore("loaded");
        setEarlierStatusInStore("failed");
        clearHistoriesInStore();
        setShownIdInStore(null);
        setHistoriesTokenInStore(null);
    });

    it("shows a history read before at once, with no request", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValueOnce(ANSWER).mockResolvedValueOnce(OTHER);
        await ensureUserHistory({ id: "g1", token: "secret" });
        await ensureUserHistory({ id: "u1", token: "secret" });

        await ensureUserHistory({ id: "g1", token: "secret" });

        expect(getActivityUsersByIdEvents).toHaveBeenCalledTimes(2);
        expect(getShownId()).toBe("g1");
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("cancels the request on its way when a history read before is chosen", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValueOnce(ANSWER).mockImplementationOnce(answerOnlyAbort);
        await ensureUserHistory({ id: "g1", token: "secret" });
        const other = ensureUserHistory({ id: "u1", token: "secret" });

        await ensureUserHistory({ id: "g1", token: "secret" });
        await other;

        expect(vi.mocked(getActivityUsersByIdEvents).mock.calls[1]?.[0].signal?.aborted).toBe(true);
        expect(getShownId()).toBe("g1");
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("reads the histories again for another admin link", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValue(ANSWER);
        await ensureUserHistory({ id: "g1", token: "old" });

        const loading = ensureUserHistory({ id: "g1", token: "new" });
        expect(getShownId()).toBeNull();
        await loading;

        expect(getActivityUsersByIdEvents).toHaveBeenCalledTimes(2);
        expect(getHistoryById("g1")).toEqual(ANSWER);
    });

    it("keeps no failed history, so it is read again", async () => {
        vi.mocked(getActivityUsersByIdEvents)
            .mockRejectedValueOnce(new TypeError("Failed to fetch"))
            .mockResolvedValueOnce(ANSWER);
        await ensureUserHistory({ id: "g1", token: "secret" });

        await ensureUserHistory({ id: "g1", token: "secret" });

        expect(getActivityUsersByIdEvents).toHaveBeenCalledTimes(2);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("is loading while the request runs, and keeps the events once they come", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValue(ANSWER);

        const loading = ensureUserHistory({ id: "g1", token: "secret" });
        expect(getHistoryStatus()).toBe("loading");
        await loading;

        expect(getActivityUsersByIdEvents).toHaveBeenCalledWith({
            id: "g1",
            token: "secret",
            before: null,
            signal: expect.any(AbortSignal),
        });
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getNext()).toBe("e1");
        expect(getHistoryStatus()).toBe("loaded");
        expect(getEarlierStatus()).toBe("idle");
    });

    it("cancels the request on its way when another user is chosen, and keeps the events of the latest", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockImplementationOnce(answerOnlyAbort).mockResolvedValueOnce(ANSWER);

        const first = ensureUserHistory({ id: "u1", token: "secret" });
        const second = ensureUserHistory({ id: "g1", token: "secret" });
        await Promise.all([first, second]);

        expect(vi.mocked(getActivityUsersByIdEvents).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockRejectedValue(new TypeError("Failed to fetch"));

        await ensureUserHistory({ id: "g1", token: "secret" });

        expect(getHistoryStatus()).toBe("failed");
    });

    it("drops an answer that comes after another user has been chosen", async () => {
        vi.mocked(getActivityUsersByIdEvents)
            .mockResolvedValueOnce({ events: [], next: null })
            .mockImplementationOnce(answerOnlyAbort);

        const first = ensureUserHistory({ id: "u1", token: "secret" });
        void ensureUserHistory({ id: "g1", token: "secret" });
        await first;

        expect(getHistoryStatus()).toBe("loading");
    });
});
