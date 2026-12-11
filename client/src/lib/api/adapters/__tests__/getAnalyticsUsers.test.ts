import { getAnalyticsUsers } from "../getAnalyticsUsers";

const ANSWER = {
    anonymous: null,
    users: [{ id: "u1", email: "anna@example.com", createdAt: 500, count: 3, lastAt: 1000 }],
};

describe("getAnalyticsUsers", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks for the users with the token in X-Admin-Token, and answers them", async () => {
        const fetchMock = vi.fn().mockResolvedValue(Response.json(ANSWER));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        const answer = await getAnalyticsUsers({ token: "secret", signal });

        expect(fetchMock).toHaveBeenCalledWith("/api/analytics/users", {
            headers: { "X-Admin-Token": "secret" },
            signal,
        });
        expect(answer).toEqual(ANSWER);
    });

    it("rejects a wrong token", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));

        await expect(getAnalyticsUsers({ token: "wrong" })).rejects.toThrow("403");
    });
});
