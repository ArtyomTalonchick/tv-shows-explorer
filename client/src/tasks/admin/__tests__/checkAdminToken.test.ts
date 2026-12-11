import { HttpError } from "@tv-shows-explorer/shared";
import { getAdminToken } from "~/lib/api";
import { getStatus, getToken } from "~/stores/adminStore";
import { checkAdminToken } from "../checkAdminToken";

vi.mock("~/lib/api", () => ({ getAdminToken: vi.fn() }));

describe("checkAdminToken", () => {
    it("keeps the token, is checking while the request runs, and valid once the server accepts the token", async () => {
        vi.mocked(getAdminToken).mockResolvedValue();

        const checking = checkAdminToken("secret");
        expect(getStatus()).toBe("checking");
        await checking;

        expect(getAdminToken).toHaveBeenCalledWith({ token: "secret" });
        expect(getToken()).toBe("secret");
        expect(getStatus()).toBe("valid");
    });

    it("is denied when the server refuses the token", async () => {
        vi.mocked(getAdminToken).mockRejectedValue(new HttpError(403));

        await checkAdminToken("wrong");

        expect(getStatus()).toBe("denied");
    });

    it("has failed when the request fails", async () => {
        vi.mocked(getAdminToken).mockRejectedValue(new TypeError("Failed to fetch"));

        await checkAdminToken("secret");

        expect(getStatus()).toBe("failed");
    });
});
