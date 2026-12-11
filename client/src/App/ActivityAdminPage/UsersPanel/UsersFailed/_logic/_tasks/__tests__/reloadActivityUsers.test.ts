import { setTokenInStore } from "~/stores/adminStore";
import { loadActivityUsers } from "~/tasks/activityAdmin/loadActivityUsers";
import { reloadActivityUsers } from "../reloadActivityUsers";

vi.mock("~/tasks/activityAdmin/loadActivityUsers", () => ({ loadActivityUsers: vi.fn() }));

describe("reloadActivityUsers", () => {
    it("reads the users again by the kept token", async () => {
        setTokenInStore("secret");

        await reloadActivityUsers();

        expect(loadActivityUsers).toHaveBeenCalledWith("secret");
    });
});
