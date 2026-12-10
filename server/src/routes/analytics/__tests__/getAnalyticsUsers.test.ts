import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { analyticsStore } from "~/routes/analytics/_stores/analyticsStore/analyticsStore";
import { analytics } from "../analytics";

vi.mock("~/routes/analytics/_stores/analyticsStore/analyticsStore", () => {
    return { analyticsStore: { add: vi.fn(), listSummaries: vi.fn() } };
});

vi.mock("~/routes/_stores/usersStore/usersStore", () => {
    return { usersStore: { get: vi.fn() } };
});

const ANN = { id: "u-ann", email: "ann@example.com", passwordHash: "hash", createdAt: 1000 };
const BOB = { id: "u-bob", email: "bob@example.com", passwordHash: "hash", createdAt: 2000 };

const open = async (headers: Record<string, string> = { "X-Admin-Token": "admin-secret" }) => {
    const response = await analytics.request("/users", { headers });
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

    it("answers the users with their email in the store's order, and the guests apart", async () => {
        vi.mocked(analyticsStore.listSummaries).mockResolvedValue([
            { userKey: "u-bob", count: 4, lastAt: 300 },
            { userKey: "anonymous", count: 9, lastAt: 200 },
            { userKey: "u-ann", count: 2, lastAt: 100 },
        ]);

        expect(await open()).toEqual({
            status: 200,
            body: {
                anonymous: { count: 9, lastAt: 200 },
                users: [
                    { id: "u-bob", email: "bob@example.com", createdAt: 2000, count: 4, lastAt: 300 },
                    { id: "u-ann", email: "ann@example.com", createdAt: 1000, count: 2, lastAt: 100 },
                ],
            },
        });
    });

    it("answers no guests as null, and leaves out a summary whose user has no account", async () => {
        vi.mocked(analyticsStore.listSummaries).mockResolvedValue([
            { userKey: "u-gone", count: 1, lastAt: 300 },
            { userKey: "u-ann", count: 2, lastAt: 100 },
        ]);

        expect(await open()).toEqual({
            status: 200,
            body: {
                anonymous: null,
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
        expect(analyticsStore.listSummaries).not.toHaveBeenCalled();
    });
});
