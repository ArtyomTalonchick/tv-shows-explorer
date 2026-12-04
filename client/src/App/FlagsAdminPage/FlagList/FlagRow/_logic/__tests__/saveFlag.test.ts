import { setFlag } from "~/tasks/flags/setFlag";
import { toaster } from "~/ui-kit/toast/toaster";
import { saveFlag } from "../saveFlag";

vi.mock("~/tasks/flags/setFlag", () => ({ setFlag: vi.fn() }));

const lastToast = () => vi.mocked(toaster.create).mock.lastCall?.[0];

describe("saveFlag", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.spyOn(toaster, "create").mockReturnValue("toast");
    });

    it("saves the value with no toast", async () => {
        vi.mocked(setFlag).mockResolvedValue();

        await expect(saveFlag({ name: "signUp", value: false })).resolves.toBe(true);

        expect(setFlag).toHaveBeenCalledWith({ name: "signUp", value: false });
        expect(toaster.create).not.toHaveBeenCalled();
    });

    it("says that the save failed, and Retry sends the same value again", async () => {
        vi.mocked(setFlag).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValue();

        await expect(saveFlag({ name: "showCard", value: "backdrop" })).resolves.toBe(false);

        expect(lastToast()).toMatchObject({ type: "error", action: { label: "Retry" } });
        lastToast()?.action?.onClick?.();
        expect(setFlag).toHaveBeenCalledTimes(2);
        expect(setFlag).toHaveBeenLastCalledWith({ name: "showCard", value: "backdrop" });
    });
});
