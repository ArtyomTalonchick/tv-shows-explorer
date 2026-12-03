import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";
import { checkFlagsToken } from "../checkFlagsToken";

vi.mock("~/lib/api", () => ({ getFlagsToken: vi.fn() }));

describe("checkFlagsToken", () => {
    it("takes a token the server accepts", async () => {
        vi.mocked(getFlagsToken).mockResolvedValue();

        await expect(checkFlagsToken("secret")).resolves.toBe(true);
        expect(getFlagsToken).toHaveBeenCalledWith({ token: "secret" });
    });

    it("refuses a token the server refuses", async () => {
        vi.mocked(getFlagsToken).mockRejectedValue(new HttpError(403));

        await expect(checkFlagsToken("wrong")).resolves.toBe(false);
    });

    it("rejects when the request fails", async () => {
        vi.mocked(getFlagsToken).mockRejectedValue(new TypeError("Failed to fetch"));

        await expect(checkFlagsToken("secret")).rejects.toThrow("Failed to fetch");
    });
});
