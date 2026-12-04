import { setTokenInStore } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "~/tasks/flags/checkFlagsToken";
import { recheckFlagsToken } from "../recheckFlagsToken";

vi.mock("~/tasks/flags/checkFlagsToken", () => ({ checkFlagsToken: vi.fn() }));

describe("recheckFlagsToken", () => {
    it("checks the kept token again", async () => {
        setTokenInStore("secret");

        await recheckFlagsToken();

        expect(checkFlagsToken).toHaveBeenCalledWith("secret");
    });
});
