import { toaster } from "~/ui-kit/toast/toaster";
import { deleteFlag } from "../_tasks/deleteFlag";
import { resetFlag } from "../resetFlag";

vi.mock("../_tasks/deleteFlag", () => ({ deleteFlag: vi.fn() }));

const lastToast = () => vi.mocked(toaster.create).mock.lastCall?.[0];

describe("resetFlag", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.spyOn(toaster, "create").mockReturnValue("toast");
    });

    it("resets the flag with no toast", async () => {
        vi.mocked(deleteFlag).mockResolvedValue();

        await resetFlag("signUp");

        expect(deleteFlag).toHaveBeenCalledWith("signUp");
        expect(toaster.create).not.toHaveBeenCalled();
    });

    it("says that the reset failed, and Retry resets again", async () => {
        vi.mocked(deleteFlag).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValue();

        await resetFlag("showCard");

        expect(lastToast()).toMatchObject({ type: "error", action: { label: "Retry" } });
        lastToast()?.action?.onClick?.();
        expect(deleteFlag).toHaveBeenCalledTimes(2);
        expect(deleteFlag).toHaveBeenLastCalledWith("showCard");
    });
});
