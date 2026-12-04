import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getStatus, getToken } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "../checkFlagsToken";

vi.mock("~/lib/api", () => ({ getFlagsToken: vi.fn() }));
vi.mock("~/lib/featureFlags", () => ({ refreshFeatureFlags: vi.fn() }));

describe("checkFlagsToken", () => {
    it("keeps the token, is checking while the request runs, and valid once the server accepts the token", async () => {
        vi.mocked(getFlagsToken).mockResolvedValue();

        const checking = checkFlagsToken("secret");
        expect(getStatus()).toBe("checking");
        await checking;

        expect(getFlagsToken).toHaveBeenCalledWith({ token: "secret" });
        expect(getToken()).toBe("secret");
        expect(getStatus()).toBe("valid");
    });

    it("is denied when the server refuses the token", async () => {
        vi.mocked(getFlagsToken).mockRejectedValue(new HttpError(403));

        await checkFlagsToken("wrong");

        expect(getStatus()).toBe("denied");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getFlagsToken).mockRejectedValue(new TypeError("Failed to fetch"));

        await checkFlagsToken("secret");

        expect(getStatus()).toBe("failed");
    });

    it("stays checking until the flags are read too", async () => {
        vi.mocked(getFlagsToken).mockResolvedValue();
        const flags = { read: (): void => {} };
        vi.mocked(refreshFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.read = resolve;
            }),
        );

        const checking = checkFlagsToken("secret");
        await Promise.resolve();
        expect(getStatus()).toBe("checking");

        flags.read();
        await checking;
        expect(refreshFeatureFlags).toHaveBeenCalled();
        expect(getStatus()).toBe("valid");
    });
});
