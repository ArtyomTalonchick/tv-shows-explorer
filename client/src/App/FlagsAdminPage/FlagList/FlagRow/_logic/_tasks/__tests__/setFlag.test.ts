import { putFlagsByName } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { setTokenInStore } from "~/stores/adminStore";
import {
    forgetPendingInStore,
    getPendingByName,
    setPendingInStore,
} from "~/App/FlagsAdminPage/_stores/flagsAdminStore";
import { setFlag } from "../setFlag";

vi.mock("~/lib/api", () => ({ putFlagsByName: vi.fn() }));
vi.mock("~/lib/featureFlags", () => ({ refreshFeatureFlags: vi.fn() }));

describe("setFlag", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        setTokenInStore("secret");
    });

    it("keeps the value as pending until the flags are read again, and sends it with the token", async () => {
        vi.mocked(putFlagsByName).mockResolvedValue();
        const flags = { read: (): void => {} };
        vi.mocked(refreshFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.read = resolve;
            }),
        );

        const saving = setFlag({ name: "signUp", value: false });
        expect(getPendingByName("signUp")).toBe(false);
        await Promise.resolve();
        await Promise.resolve();
        expect(putFlagsByName).toHaveBeenCalledWith({ name: "signUp", value: false, token: "secret" });
        expect(getPendingByName("signUp")).toBe(false);

        flags.read();
        await saving;
        expect(getPendingByName("signUp")).toBeUndefined();
    });

    it("lets the value go and rejects when the request fails", async () => {
        vi.mocked(putFlagsByName).mockRejectedValue(new TypeError("Failed to fetch"));

        await expect(setFlag({ name: "showCard", value: "backdrop" })).rejects.toThrow("Failed to fetch");

        expect(getPendingByName("showCard")).toBeUndefined();
        expect(refreshFeatureFlags).not.toHaveBeenCalled();
    });

    it.each([
        { name: "signUp" as const, pending: false },
        { name: "announcement" as const, pending: null },
    ])("sends nothing while a value of $name is being saved ($pending)", async ({ name, pending }) => {
        setPendingInStore(name, pending);

        await setFlag({ name, value: true });

        expect(putFlagsByName).not.toHaveBeenCalled();
        expect(getPendingByName(name)).toBe(pending);
        forgetPendingInStore(name);
    });
});
