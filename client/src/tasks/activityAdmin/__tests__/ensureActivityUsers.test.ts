import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { getActivityUsers } from "~/lib/api";
import {
    getGuests,
    getUsers,
    getUsersStatus,
    setUsersStatusInStore,
    setUsersTokenInStore,
} from "~/stores/activityUsersStore";
import { ensureActivityUsers } from "../ensureActivityUsers";

vi.mock("~/lib/api", () => ({ getActivityUsers: vi.fn() }));

const ANSWER: ActivityUsers = {
    guests: [{ id: "g1", count: 12, lastAt: 2000 }],
    users: [{ id: "u1", email: "anna@example.com", createdAt: 500, count: 3, lastAt: 1000 }],
};

// A request that rejects as an aborted fetch once its signal aborts, and never answers before.
const answerOnlyAbort = ({ signal }: { signal?: AbortSignal }): Promise<ActivityUsers> => {
    return new Promise((_, reject) => {
        signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
};

describe("ensureActivityUsers", () => {
    beforeEach(() => {
        setUsersStatusInStore("loaded");
        setUsersTokenInStore(null);
        vi.mocked(getActivityUsers).mockReset();
    });

    it("reads nothing for the token the users are read by already", async () => {
        vi.mocked(getActivityUsers).mockResolvedValue(ANSWER);
        await ensureActivityUsers("secret");

        await ensureActivityUsers("secret");

        expect(getActivityUsers).toHaveBeenCalledTimes(1);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("reads nothing for the token the users are being read by", async () => {
        vi.mocked(getActivityUsers).mockResolvedValue(ANSWER);

        const first = ensureActivityUsers("secret");
        await ensureActivityUsers("secret");
        await first;

        expect(getActivityUsers).toHaveBeenCalledTimes(1);
        expect(vi.mocked(getActivityUsers).mock.calls[0]?.[0].signal?.aborted).toBe(false);
    });

    it("reads the users again for the same token after a failure", async () => {
        vi.mocked(getActivityUsers).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValue(ANSWER);
        await ensureActivityUsers("secret");

        await ensureActivityUsers("secret");

        expect(getActivityUsers).toHaveBeenCalledTimes(2);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("is loading while the request runs, and keeps the answer once it comes", async () => {
        vi.mocked(getActivityUsers).mockResolvedValue(ANSWER);

        const loading = ensureActivityUsers("secret");
        expect(getUsersStatus()).toBe("loading");
        await loading;

        expect(getActivityUsers).toHaveBeenCalledWith({ token: "secret", signal: expect.any(AbortSignal) });
        expect(getGuests()).toEqual(ANSWER.guests);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("cancels the request on its way when called again, and keeps the answer of the latest call", async () => {
        vi.mocked(getActivityUsers).mockImplementationOnce(answerOnlyAbort).mockResolvedValueOnce(ANSWER);

        const first = ensureActivityUsers("old");
        const second = ensureActivityUsers("new");
        await Promise.all([first, second]);

        expect(vi.mocked(getActivityUsers).mock.calls[0]?.[0].signal?.aborted).toBe(true);
        expect(getUsers()).toEqual(ANSWER.users);
        expect(getUsersStatus()).toBe("loaded");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getActivityUsers).mockRejectedValue(new TypeError("Failed to fetch"));

        await ensureActivityUsers("secret");

        expect(getUsersStatus()).toBe("failed");
    });

    it("drops an answer that comes after a later call has started", async () => {
        vi.mocked(getActivityUsers)
            .mockResolvedValueOnce({ guests: [], users: [] })
            .mockImplementationOnce(answerOnlyAbort);

        const first = ensureActivityUsers("old");
        void ensureActivityUsers("new");
        await first;

        expect(getUsersStatus()).toBe("loading");
    });
});
