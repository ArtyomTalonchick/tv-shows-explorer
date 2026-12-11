import { Hono } from "hono";
import { requireAdminToken } from "../requireAdminToken";

const app = new Hono().get("/", requireAdminToken, (context) => context.body(null, 204));

const request = async (headers: Record<string, string> = {}) => {
    return await app.request("/", { headers });
};

describe("requireAdminToken", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("lets a request with the admin token in X-Admin-Token through", async () => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");

        expect((await request({ "X-Admin-Token": "admin-secret" })).status).toBe(204);
    });

    it.each<Record<string, string>>([
        {},
        { "X-Admin-Token": "wrong" },
        { "X-Admin-Token": "admin-secret-longer" },
        { "X-Admin-Token": "" },
    ])("answers 403 to a missing or wrong token: %j", async (headers) => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");

        const response = await request(headers);

        expect(response.status).toBe(403);
        expect(await response.json()).toEqual({ error: expect.stringContaining("X-Admin-Token") });
    });

    it("does not read the token from Authorization", async () => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");

        expect((await request({ Authorization: "Bearer admin-secret" })).status).toBe(403);
    });

    it("does not read the token from the query", async () => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");

        expect((await app.request("/?token=admin-secret")).status).toBe(403);
    });

    it.each([undefined, ""])("closes the routes to everyone without an ADMIN_TOKEN: %j", async (token) => {
        vi.stubEnv("ADMIN_TOKEN", token);

        expect((await request({ "X-Admin-Token": "" })).status).toBe(403);
        expect((await request({ "X-Admin-Token": "anything" })).status).toBe(403);
    });
});
