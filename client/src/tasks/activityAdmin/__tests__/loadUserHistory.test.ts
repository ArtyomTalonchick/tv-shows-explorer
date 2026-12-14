import type { ActivityEventsPage } from "@tv-shows-explorer/shared";
import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    getEarlierStatus,
    getEvents,
    getHistoryStatus,
    getNext,
    setEarlierStatusInStore,
    setHistoryStatusInStore,
} from "~/stores/activityHistoryStore";
import { loadUserHistory } from "../loadUserHistory";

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

type AnswerOnlyAbortParams = {
    signal?: AbortSignal;
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: AnswerOnlyAbortParams): Promise<ActivityEventsPage> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("loadUserHistory", () => {
    beforeEach(() => {
        setHistoryStatusInStore("loaded");
        setEarlierStatusInStore("failed");
    });

    it("is loading while the request runs, and keeps the events once they come", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockResolvedValue(ANSWER);

        const loading = loadUserHistory({ id: "g1", token: "secret" });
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

        const first = loadUserHistory({ id: "u1", token: "secret" });
        const second = loadUserHistory({ id: "g1", token: "secret" });
        await Promise.all([first, second]);

        expect(vi.mocked(getActivityUsersByIdEvents).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getActivityUsersByIdEvents).mockRejectedValue(new TypeError("Failed to fetch"));

        await loadUserHistory({ id: "g1", token: "secret" });

        expect(getHistoryStatus()).toBe("failed");
    });

    it("drops an answer that comes after another user has been chosen", async () => {
        vi.mocked(getActivityUsersByIdEvents)
            .mockResolvedValueOnce({ events: [], next: null })
            .mockImplementationOnce(answerOnlyAbort);

        const first = loadUserHistory({ id: "u1", token: "secret" });
        void loadUserHistory({ id: "g1", token: "secret" });
        await first;

        expect(getHistoryStatus()).toBe("loading");
    });
});
