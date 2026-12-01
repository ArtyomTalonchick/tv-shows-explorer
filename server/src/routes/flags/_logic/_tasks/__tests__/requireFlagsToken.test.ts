import { Hono } from "hono";
import { requireFlagsToken } from "../requireFlagsToken";

const app = new Hono().get("/", requireFlagsToken, (context) => context.body(null, 204));

const request = async (headers: Record<string, string> = {}) => {
    return await app.request("/", { headers });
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

    it.each([undefined, ""])("closes the writes to everyone without a FLAGS_TOKEN: %j", async (token) => {
        vi.stubEnv("FLAGS_TOKEN", token);

        expect((await request({ "X-Flags-Token": "" })).status).toBe(403);
        expect((await request({ "X-Flags-Token": "anything" })).status).toBe(403);
    });
});
