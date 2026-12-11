import { act, renderHook } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { flagsAdminStore } from "~/App/FlagsAdminPage/_stores/flagsAdminStore/flagsAdminStore";
import { resetFlag } from "../resetFlag";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));
vi.mock("../resetFlag", () => ({ resetFlag: vi.fn() }));

describe("FlagReset usePresenter", () => {
    beforeEach(() => {
        flagsAdminStore.setState({ pending: {} });
        vi.mocked(useFeatureFlag).mockReturnValue(false);
    });

    it("spins and takes no presses while its own reset runs", async () => {
        const answer: { resolve?: () => void } = {};
        vi.mocked(resetFlag).mockReturnValue(
            new Promise<void>((resolve) => {
                answer.resolve = resolve;
            }),
        );
        const { result } = renderHook(() => usePresenter({ name: "signUp" }));
        expect(result.current.loading).toBe(false);

        act(() => result.current.onClick());
        act(() => flagsAdminStore.setState({ pending: { signUp: true } }));
        expect(resetFlag).toHaveBeenCalledWith("signUp");
        expect(result.current.loading).toBe(true);
        expect(result.current.disabled).toBe(true);

        await act(async () => answer.resolve?.());
        expect(result.current.loading).toBe(false);
    });

    it("is off with no spinner while another save of the flag runs", () => {
        flagsAdminStore.setState({ pending: { signUp: true } });
        const { result } = renderHook(() => usePresenter({ name: "signUp" }));

        expect(result.current.disabled).toBe(true);
        expect(result.current.loading).toBe(false);
    });
});
