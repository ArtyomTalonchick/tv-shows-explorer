import type { FeatureFlags } from "@tv-shows-explorer/shared";
import type { FeatureFlagsConfig } from "~/lib/featureFlags";

// The same mocks for every load of the task: the test setup has loaded it with the real modules already.
const mocks = vi.hoisted(() => ({
    getFlags: vi.fn<() => Promise<FeatureFlags>>(),
    configureFeatureFlags: vi.fn<(config: FeatureFlagsConfig) => void>(),
    repeatWhileVisible: vi.fn<(run: () => Promise<void>, interval: number) => () => void>(),
}));

vi.mock("~/lib/api", () => ({ getFlags: mocks.getFlags }));
vi.mock("~/lib/featureFlags", () => ({ configureFeatureFlags: mocks.configureFeatureFlags }));
vi.mock("~/lib/pageVisibility", () => ({ repeatWhileVisible: mocks.repeatWhileVisible }));

const FLAGS: FeatureFlags = { showCard: "backdrop", signUp: false, announcement: null };

const setFlags = vi.fn<(values: Record<string, unknown>) => void>();

// The config the task hands the flags, from a fresh load of the task with the mocks above.
const readConfig = async (): Promise<FeatureFlagsConfig> => {
    vi.resetModules();
    const { connectFeatureFlags } = await import("../connectFeatureFlags");
    connectFeatureFlags();
    const config = mocks.configureFeatureFlags.mock.lastCall?.[0];
    if (!config) {
        throw new Error("connectFeatureFlags configured nothing");
    }
    return config;
};

// Starts the watching of the config with `setFlags` and runs one poll of it.
const pollOnce = async (): Promise<void> => {
    const config = await readConfig();
    config.watchFlags(setFlags);
    await mocks.repeatWhileVisible.mock.lastCall?.[0]();
};

describe("connectFeatureFlags", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("polls every 3 s while the page is visible, once someone reads the flags", async () => {
        const config = await readConfig();
        expect(mocks.repeatWhileVisible).not.toHaveBeenCalled();

        config.watchFlags(setFlags);

        expect(mocks.repeatWhileVisible).toHaveBeenCalledWith(expect.any(Function), 3000);
    });

    it("hands each answer of a poll to the setter of the flags", async () => {
        mocks.getFlags.mockResolvedValue(FLAGS);

        await pollOnce();

        expect(setFlags).toHaveBeenCalledWith(FLAGS);
    });

    it("hands nothing when a poll fails, and leaves the failure to the repeat", async () => {
        mocks.getFlags.mockRejectedValue(new Error("offline"));

        await expect(pollOnce()).rejects.toThrow("offline");

        expect(setFlags).not.toHaveBeenCalled();
    });
});
