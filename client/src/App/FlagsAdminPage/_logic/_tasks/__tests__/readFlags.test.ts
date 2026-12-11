import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getStatus } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import { readFlags } from "../readFlags";

vi.mock("~/lib/featureFlags", () => ({ refreshFeatureFlags: vi.fn() }));

describe("readFlags", () => {
    it("is loading until the flags are read, and loaded once they are", async () => {
        const flags = { read: (): void => {} };
        vi.mocked(refreshFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.read = resolve;
            }),
        );

        const reading = readFlags();
        await Promise.resolve();
        expect(getStatus()).toBe("loading");

        flags.read();
        await reading;
        expect(getStatus()).toBe("loaded");
    });
});
