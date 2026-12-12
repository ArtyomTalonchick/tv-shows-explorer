import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { activityStore } from "~/routes/activity/_stores/activityStore/activityStore";
import { activity } from "../activity";

vi.mock("~/routes/activity/_stores/activityStore/activityStore", () => {
    return { activityStore: { add: vi.fn(), listSummaries: vi.fn() } };
});

vi.mock("~/routes/_stores/usersStore/usersStore", () => {
    return { usersStore: { get: vi.fn() } };
});

const ANN = { id: "u-ann", email: "ann@example.com", passwordHash: "hash", createdAt: 1000 };
const BOB = { id: "u-bob", email: "bob@example.com", passwordHash: "hash", createdAt: 2000 };

const open = async (headers: Record<string, string> = { "X-Admin-Token": "admin-secret" }) => {
    const response = await activity.request("/users", { headers });
    return { status: response.status, body: (await response.json()) as unknown };
};

describe("GET /users", () => {
    beforeEach(() => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");
        vi.mocked(usersStore.get).mockImplementation(async (id) => [ANN, BOB].find((user) => user.id === id) ?? null);
    });

    afterEach(() => {
        vi.resetAllMocks();
        vi.unstubAllEnvs();
    });

    it("answers the guests and the users with their email apart, each in the store's order", async () => {
        vi.mocked(activityStore.listSummaries).mockResolvedValue([
            { userKey: "u-bob", guest: false, count: 4, lastAt: 300 },
            { userKey: "g-two", guest: true, count: 9, lastAt: 250 },
            { userKey: "g-one", guest: true, count: 1, lastAt: 200 },
            { userKey: "u-ann", guest: false, count: 2, lastAt: 100 },
        ]);

        expect(await open()).toEqual({
            status: 200,
            body: {
                guests: [
                    { id: "g-two", count: 9, lastAt: 250 },
                    { id: "g-one", count: 1, lastAt: 200 },
                ],
                users: [
                    { id: "u-bob", email: "bob@example.com", createdAt: 2000, count: 4, lastAt: 300 },
                    { id: "u-ann", email: "ann@example.com", createdAt: 1000, count: 2, lastAt: 100 },
                ],
            },
        });
    });

    it("leaves out a summary of no guest with no account, the guests' one of before #130 too", async () => {
        vi.mocked(activityStore.listSummaries).mockResolvedValue([
            { userKey: "u-gone", guest: false, count: 1, lastAt: 300 },
            { userKey: "anonymous", guest: false, count: 5, lastAt: 200 },
            { userKey: "u-ann", guest: false, count: 2, lastAt: 100 },
        ]);

        expect(await open()).toEqual({
            status: 200,
            body: {
                guests: [],
                users: [{ id: "u-ann", email: "ann@example.com", createdAt: 1000, count: 2, lastAt: 100 }],
            },
        });
    });

    it.each<{ case: string; headers: Record<string, string> }>([
        { case: "no token", headers: {} },
        { case: "a wrong token", headers: { "X-Admin-Token": "guess" } },
    ])("refuses $case with 403 and reads nothing", async ({ headers }) => {
        expect(await open(headers)).toEqual({
            status: 403,
            body: { error: "Send the admin token in X-Admin-Token" },
        });
        expect(activityStore.listSummaries).not.toHaveBeenCalled();
    });
});
