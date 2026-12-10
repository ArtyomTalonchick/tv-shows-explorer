import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { featureFlagsStore } from "~/stores/featureFlagsStore/featureFlagsStore";
import { flags } from "../flags";

vi.mock("~/stores/featureFlagsStore/featureFlagsStore", () => {
    return { featureFlagsStore: { read: vi.fn(), set: vi.fn(), reset: vi.fn() } };
});

const FLAGS: FeatureFlags = { showCard: "poster", signUp: false, announcement: null };

const open = async (path: string, query: string) => {
    return await flags.request(`/${path}/set?${query}`);
};

describe("GET /api/flags/:name/set", () => {
    beforeEach(() => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");
        vi.mocked(featureFlagsStore.read).mockResolvedValue(FLAGS);
    });

    afterEach(() => {
        vi.resetAllMocks();
        vi.unstubAllEnvs();
    });

    it.each([
        ["showCard", "backdrop", "backdrop"],
        ["signUp", "false", false],
        ["signUp", "true", true],
        ["announcement", "  Maintenance on Sunday ", "Maintenance on Sunday"],
        ["announcement", "false", "false"],
        ["announcement", "", null],
    ])("/%s?value=%j sets the value read as text, then as JSON", async (name, value, stored) => {
        const response = await open(name, `value=${encodeURIComponent(value)}&token=admin-secret`);

        expect(response.status).toBe(200);
        expect(featureFlagsStore.set).toHaveBeenCalledWith(name, stored);
    });

    it("answers the values of every flag after the change, not to be cached", async () => {
        const response = await open("signUp", "value=false&token=admin-secret");

        expect(await response.json()).toEqual(FLAGS);
        expect(response.headers.get("Cache-Control")).toBe("no-store");
    });

    it("puts the flag back to its default with no value", async () => {
        const response = await open("signUp", "token=admin-secret");

        expect(response.status).toBe(200);
        expect(response.headers.get("Cache-Control")).toBe("no-store");
        expect(featureFlagsStore.reset).toHaveBeenCalledWith("signUp");
        expect(featureFlagsStore.set).not.toHaveBeenCalled();
        expect(await response.json()).toEqual(FLAGS);
    });

    it.each([
        ["grid", "value=backdrop", "showCard"],
        ["showCard", "value=grid", '"poster"|"backdrop"'],
        ["signUp", "value=yes", "expected boolean"],
        ["signUp", "value=1", "expected boolean"],
        ["signUp", "value=", "expected boolean"],
    ])("/%s?%s answers 400 with what is allowed", async (name, query, allowed) => {
        const response = await open(name, `${query}&token=admin-secret`);

        expect(response.status).toBe(400);
        expect(await response.json()).toEqual({ error: expect.stringContaining(allowed) });
        expect(featureFlagsStore.set).not.toHaveBeenCalled();
        expect(featureFlagsStore.reset).not.toHaveBeenCalled();
    });

    it.each(["value=false", "value=false&token=wrong", ""])(
        "answers 403 to a link without the admin token and writes nothing: %j",
        async (query) => {
            const response = await open("signUp", query);

            expect(response.status).toBe(403);
            expect(featureFlagsStore.set).not.toHaveBeenCalled();
            expect(featureFlagsStore.reset).not.toHaveBeenCalled();
        },
    );

    it("does not take the token from X-Admin-Token: a link sends no headers", async () => {
        const response = await flags.request("/signUp/set?value=false", {
            headers: { "X-Admin-Token": "admin-secret" },
        });

        expect(response.status).toBe(403);
    });
});
