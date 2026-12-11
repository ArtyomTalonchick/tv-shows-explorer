import { act, renderHook } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { flagsAdminStore } from "~/App/FlagsAdminPage/_stores/flagsAdminStore/flagsAdminStore";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));
const onSave = vi.fn();

describe("FlagSwitch usePresenter", () => {
    beforeEach(() => {
        flagsAdminStore.setState({ pending: {} });
        vi.mocked(useFeatureFlag).mockReturnValue(false);
        onSave.mockReset().mockResolvedValue(true);
    });

    it("spins while its own save runs", async () => {
        const answer: { resolve?: (saved: boolean) => void } = {};
        onSave.mockReturnValue(
            new Promise<boolean>((resolve) => {
                answer.resolve = resolve;
            }),
        );
        const { result } = renderHook(() => usePresenter({ name: "signUp", onSave }));

        act(() => result.current.onChange(true));
        act(() => flagsAdminStore.setState({ pending: { signUp: true } }));
        expect(result.current.loading).toBe(true);
        expect(result.current.disabled).toBe(false);

        await act(async () => answer.resolve?.(true));
        expect(onSave).toHaveBeenCalledWith({ name: "signUp", value: true });
        expect(result.current.loading).toBe(false);
    });

    it("shows the default and turns off, with no spinner, while the flag is reset", () => {
        flagsAdminStore.setState({ pending: { signUp: true } });
        const { result } = renderHook(() => usePresenter({ name: "signUp", onSave }));

        expect(result.current.checked).toBe(true);
        expect(result.current.disabled).toBe(true);
        expect(result.current.loading).toBe(false);
    });
});
