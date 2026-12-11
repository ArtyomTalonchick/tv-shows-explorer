import type { AnalyticsEventsPage } from "@tv-shows-explorer/shared";
import { getAnalyticsUsersByIdEvents } from "~/lib/api";
import { getEvents, getHistoryStatus, setHistoryStatusInStore } from "~/stores/analyticsHistoryStore";
import { loadUserHistory } from "../loadUserHistory";

vi.mock("~/lib/api", () => ({ getAnalyticsUsersByIdEvents: vi.fn() }));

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

type AnswerOnlyAbortParams = {
    signal?: AbortSignal;
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: AnswerOnlyAbortParams): Promise<AnalyticsEventsPage> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("loadUserHistory", () => {
    beforeEach(() => {
        setHistoryStatusInStore("loaded");
    });

    it("is loading while the request runs, and keeps the events once they come", async () => {
        vi.mocked(getAnalyticsUsersByIdEvents).mockResolvedValue(ANSWER);

        const loading = loadUserHistory({ id: "anonymous", token: "secret" });
        expect(getHistoryStatus()).toBe("loading");
        await loading;

        expect(getAnalyticsUsersByIdEvents).toHaveBeenCalledWith({
            id: "anonymous",
            token: "secret",
            signal: expect.any(AbortSignal),
        });
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("cancels the request on its way when another user is chosen, and keeps the events of the latest", async () => {
        vi.mocked(getAnalyticsUsersByIdEvents).mockImplementationOnce(answerOnlyAbort).mockResolvedValueOnce(ANSWER);

        const first = loadUserHistory({ id: "u1", token: "secret" });
        const second = loadUserHistory({ id: "anonymous", token: "secret" });
        await Promise.all([first, second]);

        expect(vi.mocked(getAnalyticsUsersByIdEvents).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getEvents()).toEqual(ANSWER.events);
        expect(getHistoryStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getAnalyticsUsersByIdEvents).mockRejectedValue(new TypeError("Failed to fetch"));

        await loadUserHistory({ id: "anonymous", token: "secret" });

        expect(getHistoryStatus()).toBe("failed");
    });

    it("drops an answer that comes after another user has been chosen", async () => {
        vi.mocked(getAnalyticsUsersByIdEvents)
            .mockResolvedValueOnce({ events: [], next: null })
            .mockImplementationOnce(answerOnlyAbort);

        const first = loadUserHistory({ id: "u1", token: "secret" });
        void loadUserHistory({ id: "anonymous", token: "secret" });
        await first;

        expect(getHistoryStatus()).toBe("loading");
    });
});
