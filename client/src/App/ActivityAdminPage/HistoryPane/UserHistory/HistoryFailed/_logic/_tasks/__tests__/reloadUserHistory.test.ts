import { setTokenInStore } from "~/stores/adminStore";
import { ensureUserHistory } from "~/tasks/activityAdmin/ensureUserHistory";
import { reloadUserHistory } from "../reloadUserHistory";

vi.mock("~/tasks/activityAdmin/ensureUserHistory", () => ({ ensureUserHistory: vi.fn() }));

describe("reloadUserHistory", () => {
    it("reads the history of the user again by the kept token", async () => {
        setTokenInStore("secret");

        await reloadUserHistory("u1");

        expect(ensureUserHistory).toHaveBeenCalledWith({ id: "u1", token: "secret" });
    });
});
