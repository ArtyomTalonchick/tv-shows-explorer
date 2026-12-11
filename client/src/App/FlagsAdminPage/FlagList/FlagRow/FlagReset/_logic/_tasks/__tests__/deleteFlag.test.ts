import { deleteFlagsByName } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { setTokenInStore } from "~/stores/adminStore";
import {
    forgetPendingInStore,
    getPendingByName,
    setPendingInStore,
} from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import { deleteFlag } from "../deleteFlag";

vi.mock("~/lib/api", () => ({ deleteFlagsByName: vi.fn() }));
vi.mock("~/lib/featureFlags", () => ({ refreshFeatureFlags: vi.fn() }));

describe("deleteFlag", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        setTokenInStore("secret");
    });

    it("keeps the default as pending until the flags are read again, and sends the token", async () => {
        vi.mocked(deleteFlagsByName).mockResolvedValue();
        const flags = { read: (): void => {} };
        vi.mocked(refreshFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.read = resolve;
            }),
        );

        const resetting = deleteFlag("showCard");
        expect(getPendingByName("showCard")).toBe("poster");
        await Promise.resolve();
        await Promise.resolve();
        expect(deleteFlagsByName).toHaveBeenCalledWith({ name: "showCard", token: "secret" });
        expect(getPendingByName("showCard")).toBe("poster");

        flags.read();
        await resetting;
        expect(getPendingByName("showCard")).toBeUndefined();
    });

    it("lets the default go and rejects when the request fails", async () => {
        vi.mocked(deleteFlagsByName).mockRejectedValue(new TypeError("Failed to fetch"));

        await expect(deleteFlag("signUp")).rejects.toThrow("Failed to fetch");

        expect(getPendingByName("signUp")).toBeUndefined();
        expect(refreshFeatureFlags).not.toHaveBeenCalled();
    });

    it("sends nothing while a value of the flag is being saved", async () => {
        setPendingInStore("announcement", "Hello");

        await deleteFlag("announcement");

        expect(deleteFlagsByName).not.toHaveBeenCalled();
        expect(getPendingByName("announcement")).toBe("Hello");
        forgetPendingInStore("announcement");
    });
});
