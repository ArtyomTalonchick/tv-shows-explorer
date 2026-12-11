import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { getActivityUsers } from "~/lib/api";
import { getAnonymous, getUsers, getUsersStatus, setUsersStatusInStore } from "~/stores/activityUsersStore";
import { loadActivityUsers } from "../loadActivityUsers";

vi.mock("~/lib/api", () => ({ getActivityUsers: vi.fn() }));

const ANSWER: ActivityUsers = {
    anonymous: { count: 12, lastAt: 2000 },
    users: [{ id: "u1", email: "anna@example.com", createdAt: 500, count: 3, lastAt: 1000 }],
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: { signal?: AbortSignal }): Promise<ActivityUsers> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("loadActivityUsers", () => {
    beforeEach(() => {
        setUsersStatusInStore("loaded");
    });

    it("is loading while the request runs, and keeps the answer once it comes", async () => {
        vi.mocked(getActivityUsers).mockResolvedValue(ANSWER);

        const loading = loadActivityUsers("secret");
        expect(getUsersStatus()).toBe("loading");
        await loading;

        expect(getActivityUsers).toHaveBeenCalledWith({ token: "secret", signal: expect.any(AbortSignal) });
        expect(getAnonymous()).toEqual(ANSWER.anonymous);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("cancels the request on its way when called again, and keeps the answer of the latest call", async () => {
        vi.mocked(getActivityUsers).mockImplementationOnce(answerOnlyAbort).mockResolvedValueOnce(ANSWER);

        const first = loadActivityUsers("old");
        const second = loadActivityUsers("new");
        await Promise.all([first, second]);

        expect(vi.mocked(getActivityUsers).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getActivityUsers).mockRejectedValue(new TypeError("Failed to fetch"));

        await loadActivityUsers("secret");

        expect(getUsersStatus()).toBe("failed");
    });

    it("drops an answer that comes after a later call has started", async () => {
        vi.mocked(getActivityUsers)
            .mockResolvedValueOnce({ anonymous: null, users: [] })
            .mockImplementationOnce(answerOnlyAbort);

        const first = loadActivityUsers("old");
        void loadActivityUsers("new");
        await first;

        expect(getUsersStatus()).toBe("loading");
    });
});
