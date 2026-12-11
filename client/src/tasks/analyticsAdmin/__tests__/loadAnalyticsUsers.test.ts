import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { getAnalyticsUsers } from "~/lib/api";
import { getAnonymous, getUsers, getUsersStatus, setUsersStatusInStore } from "~/stores/analyticsAdminStore";
import { loadAnalyticsUsers } from "../loadAnalyticsUsers";

vi.mock("~/lib/api", () => ({ getAnalyticsUsers: vi.fn() }));

const ANSWER: AnalyticsUsers = {
    anonymous: { count: 12, lastAt: 2000 },
    users: [{ id: "u1", email: "anna@example.com", createdAt: 500, count: 3, lastAt: 1000 }],
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: { signal?: AbortSignal }): Promise<AnalyticsUsers> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("loadAnalyticsUsers", () => {
    beforeEach(() => {
        setUsersStatusInStore("loaded");
    });

    it("is loading while the request runs, and keeps the answer once it comes", async () => {
        vi.mocked(getAnalyticsUsers).mockResolvedValue(ANSWER);

        const loading = loadAnalyticsUsers("secret");
        expect(getUsersStatus()).toBe("loading");
        await loading;

        expect(getAnalyticsUsers).toHaveBeenCalledWith({ token: "secret", signal: expect.any(AbortSignal) });
        expect(getAnonymous()).toEqual(ANSWER.anonymous);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("cancels the request on its way when called again, and keeps the answer of the latest call", async () => {
        vi.mocked(getAnalyticsUsers).mockImplementationOnce(answerOnlyAbort).mockResolvedValueOnce(ANSWER);

        const first = loadAnalyticsUsers("old");
        const second = loadAnalyticsUsers("new");
        await Promise.all([first, second]);

        expect(vi.mocked(getAnalyticsUsers).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getAnalyticsUsers).mockRejectedValue(new TypeError("Failed to fetch"));

        await loadAnalyticsUsers("secret");

        expect(getUsersStatus()).toBe("failed");
    });

    it("drops an answer that comes after a later call has started", async () => {
        vi.mocked(getAnalyticsUsers)
            .mockResolvedValueOnce({ anonymous: null, users: [] })
            .mockImplementationOnce(answerOnlyAbort);

        const first = loadAnalyticsUsers("old");
        void loadAnalyticsUsers("new");
        await first;

        expect(getUsersStatus()).toBe("loading");
    });
});
