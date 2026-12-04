import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";
import { getStatus, getToken } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "../checkFlagsToken";

vi.mock("~/lib/api", () => ({ getFlagsToken: vi.fn() }));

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
});
