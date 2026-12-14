import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getStatus, setStatusInStore } from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import { ensureFlags } from "../ensureFlags";

vi.mock("~/lib/featureFlags", () => ({ refreshFeatureFlags: vi.fn() }));

describe("ensureFlags", () => {
    it("is loading until the flags are read, and loaded once they are", async () => {
        const flags = { read: (): void => {} };
        vi.mocked(refreshFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.read = resolve;
            }),
        );

        const reading = ensureFlags();
        await Promise.resolve();
        expect(getStatus()).toBe("loading");

        flags.read();
        await reading;
        expect(getStatus()).toBe("loaded");
    });

    it("does not read the flags again once they are read", async () => {
        setStatusInStore("loaded");
        vi.mocked(refreshFeatureFlags).mockClear();

        await ensureFlags();

        expect(refreshFeatureFlags).not.toHaveBeenCalled();
        expect(getStatus()).toBe("loaded");
    });
});
