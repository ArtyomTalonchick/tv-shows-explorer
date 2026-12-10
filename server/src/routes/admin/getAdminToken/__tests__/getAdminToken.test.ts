import { admin } from "../../admin";

describe("GET /api/admin/token", () => {
    beforeEach(() => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("answers 204 with no body to the admin token", async () => {
        const response = await admin.request("/token", { headers: { "X-Admin-Token": "admin-secret" } });

        expect(response.status).toBe(204);
        expect(await response.text()).toBe("");
    });

    it("answers 403 to a wrong token", async () => {
        const response = await admin.request("/token", { headers: { "X-Admin-Token": "wrong" } });

        expect(response.status).toBe(403);
    });
});
