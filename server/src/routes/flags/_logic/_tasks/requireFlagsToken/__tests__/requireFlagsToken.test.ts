import { Hono } from "hono";
import { requireFlagsToken } from "../requireFlagsToken";

const app = new Hono()
    .get("/header", requireFlagsToken("header"), (context) => context.body(null, 204))
    .get("/query", requireFlagsToken("query"), (context) => context.body(null, 204));

const request = async (headers: Record<string, string> = {}) => {
    return await app.request("/header", { headers });
};

const open = async (query: string) => {
    return await app.request(`/query${query}`);
};

describe("requireFlagsToken", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("lets a request with the flags token in X-Flags-Token through", async () => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        expect((await request({ "X-Flags-Token": "flags-secret" })).status).toBe(204);
    });

    it.each<Record<string, string>>([
        {},
        { "X-Flags-Token": "wrong" },
        { "X-Flags-Token": "flags-secret-longer" },
        { "X-Flags-Token": "" },
    ])("answers 403 to a missing or wrong token: %j", async (headers) => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        const response = await request(headers);

        expect(response.status).toBe(403);
        expect(await response.json()).toEqual({ error: expect.stringContaining("X-Flags-Token") });
    });

    it("does not read the token from Authorization", async () => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        expect((await request({ Authorization: "Bearer flags-secret" })).status).toBe(403);
    });

    it("does not read the token from the query where the route takes it from the header", async () => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        expect((await app.request("/header?token=flags-secret")).status).toBe(403);
    });

    it("lets a link with the flags token in ?token= through", async () => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        expect((await open("?token=flags-secret")).status).toBe(204);
    });

    it.each(["", "?token=wrong", "?token="])(
        "answers 403 to a link with a missing or wrong token: %j",
        async (query) => {
            vi.stubEnv("FLAGS_TOKEN", "flags-secret");

            const response = await open(query);

            expect(response.status).toBe(403);
            expect(await response.json()).toEqual({ error: expect.stringContaining("?token=") });
        },
    );

    it("does not read the token from X-Flags-Token where the route takes it from the query", async () => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");

        expect((await app.request("/query", { headers: { "X-Flags-Token": "flags-secret" } })).status).toBe(403);
    });

    it.each([undefined, ""])("closes the writes to everyone without a FLAGS_TOKEN: %j", async (token) => {
        vi.stubEnv("FLAGS_TOKEN", token);

        expect((await request({ "X-Flags-Token": "" })).status).toBe(403);
        expect((await request({ "X-Flags-Token": "anything" })).status).toBe(403);
        expect((await open("?token=")).status).toBe(403);
        expect((await open("?token=anything")).status).toBe(403);
    });
});
