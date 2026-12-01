import { flags } from "../../flags";

describe("GET /api/flags/token", () => {
    beforeEach(() => {
        vi.stubEnv("FLAGS_TOKEN", "flags-secret");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("answers 204 with no body to the flags token", async () => {
        const response = await flags.request("/token", { headers: { "X-Flags-Token": "flags-secret" } });

        expect(response.status).toBe(204);
        expect(await response.text()).toBe("");
    });

    it("answers 403 to a wrong token", async () => {
        const response = await flags.request("/token", { headers: { "X-Flags-Token": "wrong" } });

        expect(response.status).toBe(403);
    });
});
