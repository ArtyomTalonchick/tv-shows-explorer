import { setTokenInStore } from "~/stores/adminStore";
import { loadUserHistory } from "~/tasks/activityAdmin/loadUserHistory";
import { reloadUserHistory } from "../reloadUserHistory";

vi.mock("~/tasks/activityAdmin/loadUserHistory", () => ({ loadUserHistory: vi.fn() }));

describe("reloadUserHistory", () => {
    it("reads the history of the user again by the kept token", async () => {
        setTokenInStore("secret");

        await reloadUserHistory("u1");

        expect(loadUserHistory).toHaveBeenCalledWith({ id: "u1", token: "secret" });
    });
});
