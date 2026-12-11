import { setTokenInStore } from "~/stores/adminStore";
import { loadAnalyticsUsers } from "~/tasks/analyticsAdmin/loadAnalyticsUsers";
import { reloadAnalyticsUsers } from "../reloadAnalyticsUsers";

vi.mock("~/tasks/analyticsAdmin/loadAnalyticsUsers", () => ({ loadAnalyticsUsers: vi.fn() }));

describe("reloadAnalyticsUsers", () => {
    it("reads the users again by the kept token", async () => {
        setTokenInStore("secret");

        await reloadAnalyticsUsers();

        expect(loadAnalyticsUsers).toHaveBeenCalledWith("secret");
    });
});
