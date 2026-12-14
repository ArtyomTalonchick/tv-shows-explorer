import { setTokenInStore } from "~/stores/adminStore";
import { ensureActivityUsers } from "~/tasks/activityAdmin/ensureActivityUsers";
import { reloadActivityUsers } from "../reloadActivityUsers";

vi.mock("~/tasks/activityAdmin/ensureActivityUsers", () => ({ ensureActivityUsers: vi.fn() }));

describe("reloadActivityUsers", () => {
    it("reads the users again by the kept token", async () => {
        setTokenInStore("secret");

        await reloadActivityUsers();

        expect(ensureActivityUsers).toHaveBeenCalledWith("secret");
    });
});
