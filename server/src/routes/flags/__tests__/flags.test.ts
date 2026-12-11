import { featureFlagsStore } from "~/stores/featureFlagsStore/featureFlagsStore";
import { flags } from "../flags";

vi.mock("~/stores/featureFlagsStore/featureFlagsStore", () => {
    return { featureFlagsStore: { read: vi.fn(), set: vi.fn(), reset: vi.fn() } };
});

const TOKEN = { "X-Admin-Token": "admin-secret" };

const put = async (name: string, body: string, headers: Record<string, string> = TOKEN) => {
    return await flags.request(`/${name}`, {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body,
    });
};

const remove = async (name: string, headers: Record<string, string> = TOKEN) => {
    return await flags.request(`/${name}`, { method: "DELETE", headers });
};

describe("the writes of /api/flags", () => {
    beforeEach(() => {
        vi.stubEnv("ADMIN_TOKEN", "admin-secret");
    });

    afterEach(() => {
        vi.resetAllMocks();
        vi.unstubAllEnvs();
    });

    it.each([
        ["showCard", '{"value":"backdrop"}', "backdrop"],
        ["signUp", '{"value":false}', false],
        ["announcement", '{"value":"  Maintenance on Sunday "}', "Maintenance on Sunday"],
        ["announcement", '{"value":"   "}', null],
        ["announcement", '{"value":null}', null],
    ])("PUT /%s %s sets the value checked by the flag's schema", async (name, body, stored) => {
        const response = await put(name, body);

        expect(response.status).toBe(204);
        expect(featureFlagsStore.set).toHaveBeenCalledWith(name, stored);
    });

    it.each([
        ["grid", '{"value":"backdrop"}', "showCard"],
        ["showCard", '{"value":"grid"}', '"poster"|"backdrop"'],
        ["signUp", '{"value":"yes"}', "boolean"],
        ["signUp", "{}", "expected boolean"],
        ["showCard", "{}", '"poster"|"backdrop"'],
    ])("PUT /%s %s answers 400 with what is allowed", async (name, body, allowed) => {
        const response = await put(name, body);

        expect(response.status).toBe(400);
        expect(await response.json()).toEqual({ error: expect.stringContaining(allowed) });
        expect(featureFlagsStore.set).not.toHaveBeenCalled();
    });

    it("DELETE puts the flag back to its default", async () => {
        const response = await remove("signUp");

        expect(response.status).toBe(204);
        expect(featureFlagsStore.reset).toHaveBeenCalledWith("signUp");
    });

    it("DELETE answers 400 with the names allowed to an unknown one", async () => {
        const response = await remove("grid");

        expect(response.status).toBe(400);
        expect(await response.json()).toEqual({ error: expect.stringContaining("announcement") });
        expect(featureFlagsStore.reset).not.toHaveBeenCalled();
    });

    it.each<Record<string, string>>([{}, { "X-Admin-Token": "wrong" }])(
        "answers 403 to a write without the admin token and writes nothing: %j",
        async (headers) => {
            expect((await put("signUp", '{"value":false}', headers)).status).toBe(403);
            expect((await remove("signUp", headers)).status).toBe(403);
            expect(featureFlagsStore.set).not.toHaveBeenCalled();
            expect(featureFlagsStore.reset).not.toHaveBeenCalled();
        },
    );

    it("has no link that sets a flag: GET /:name/set answers 404 and writes nothing", async () => {
        const response = await flags.request("/signUp/set?value=false&token=admin-secret");

        expect(response.status).toBe(404);
        expect(featureFlagsStore.set).not.toHaveBeenCalled();
        expect(featureFlagsStore.reset).not.toHaveBeenCalled();
    });

    it("keeps the reading open with no token", async () => {
        vi.mocked(featureFlagsStore.read).mockResolvedValue({ showCard: "poster", signUp: true, announcement: null });

        expect((await flags.request("/")).status).toBe(200);
    });
});
