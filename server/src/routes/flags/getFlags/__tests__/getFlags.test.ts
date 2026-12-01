import { Hono } from "hono";
import { featureFlagsStore } from "~/routes/_stores/featureFlagsStore/featureFlagsStore";
import { getFlags } from "../getFlags";

vi.mock("~/routes/_stores/featureFlagsStore/featureFlagsStore", () => {
    return { featureFlagsStore: { read: vi.fn() } };
});

const app = new Hono().get("/", getFlags);

describe("GET /api/flags", () => {
    afterEach(() => {
        vi.resetAllMocks();
    });

    it("answers the values of every flag, read from the store", async () => {
        vi.mocked(featureFlagsStore.read).mockResolvedValue({
            showCard: "backdrop",
            signUp: false,
            announcement: "Maintenance on Sunday",
        });

        const response = await app.request("/");

        expect(response.status).toBe(200);
        expect(await response.json()).toEqual({
            showCard: "backdrop",
            signUp: false,
            announcement: "Maintenance on Sunday",
        });
    });

    it("answers an error, not the defaults, when the stored values fail the schema", async () => {
        vi.mocked(featureFlagsStore.read).mockRejectedValue(new Error("invalid document"));

        const response = await app.request("/");

        expect(response.status).toBe(500);
    });
});
