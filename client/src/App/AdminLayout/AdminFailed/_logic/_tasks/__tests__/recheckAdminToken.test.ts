import { setTokenInStore } from "~/stores/adminStore";
import { checkAdminToken } from "~/tasks/admin/checkAdminToken";
import { recheckAdminToken } from "../recheckAdminToken";

vi.mock("~/tasks/admin/checkAdminToken", () => ({ checkAdminToken: vi.fn() }));

describe("recheckAdminToken", () => {
    it("checks the kept token again", async () => {
        setTokenInStore("secret");

        await recheckAdminToken();

        expect(checkAdminToken).toHaveBeenCalledWith("secret");
    });
});
