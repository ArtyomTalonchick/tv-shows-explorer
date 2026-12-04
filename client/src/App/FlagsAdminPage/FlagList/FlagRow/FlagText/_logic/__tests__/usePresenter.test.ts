import { act, renderHook } from "@testing-library/react";
import type { KeyboardEvent } from "react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { flagsAdminStore } from "~/stores/flagsAdminStore/flagsAdminStore";
import { usePresenter } from "../usePresenter";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));
const onSave = vi.fn();

const press = (key: string): KeyboardEvent<HTMLInputElement> => ({ key }) as KeyboardEvent<HTMLInputElement>;

describe("FlagText usePresenter", () => {
    beforeEach(() => {
        flagsAdminStore.setState({ pending: {} });
        vi.mocked(useFeatureFlag).mockReturnValue("Maintenance");
        onSave.mockReset().mockResolvedValue(true);
    });

    it("shows the live text, and turns Save on only while the field differs from it", () => {
        const { result } = renderHook(() => usePresenter({ name: "announcement", onSave }));
        expect(result.current.field.value).toBe("Maintenance");
        expect(result.current.save.disabled).toBe(true);

        act(() => result.current.field.onChange("Maintenance on Sunday"));

        expect(result.current.field.value).toBe("Maintenance on Sunday");
        expect(result.current.save.disabled).toBe(false);
    });

    it("saves the typed text by Save, then shows the live text again", async () => {
        const { result, rerender } = renderHook(() => usePresenter({ name: "announcement", onSave }));
        act(() => result.current.field.onChange("Maintenance on Sunday"));

        await act(async () => result.current.save.onClick());
        vi.mocked(useFeatureFlag).mockReturnValue("Changed in another tab");
        rerender();

        expect(onSave).toHaveBeenCalledWith({ name: "announcement", value: "Maintenance on Sunday" });
        expect(result.current.field.value).toBe("Changed in another tab");
    });

    it("keeps the typed text when the save fails", async () => {
        onSave.mockResolvedValue(false);
        const { result } = renderHook(() => usePresenter({ name: "announcement", onSave }));
        act(() => result.current.field.onChange("Maintenance on Sunday"));

        await act(async () => result.current.save.onClick());

        expect(result.current.field.value).toBe("Maintenance on Sunday");
        expect(result.current.save.disabled).toBe(false);
    });

    it.each([
        { key: "Enter", calls: 1 },
        { key: "a", calls: 0 },
    ])("saves by $key: $calls time(s)", async ({ key, calls }) => {
        const { result } = renderHook(() => usePresenter({ name: "announcement", onSave }));
        act(() => result.current.field.onChange(""));

        await act(async () => result.current.field.onKeyDown?.(press(key)));

        expect(onSave).toHaveBeenCalledTimes(calls);
    });

    it("saves nothing by Enter while the text is unchanged", async () => {
        const { result } = renderHook(() => usePresenter({ name: "announcement", onSave }));

        await act(async () => result.current.field.onKeyDown?.(press("Enter")));

        expect(onSave).not.toHaveBeenCalled();
    });

    it("disables the field and spins Save while the text is saved", () => {
        flagsAdminStore.setState({ pending: { announcement: "Maintenance on Sunday" } });
        const { result } = renderHook(() => usePresenter({ name: "announcement", onSave }));

        expect(result.current.field.disabled).toBe(true);
        expect(result.current.save.loading).toBe(true);
    });
});
