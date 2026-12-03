import { act, renderHook } from "@testing-library/react";
import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { getFlags } from "~/lib/api";

vi.mock("~/lib/api", () => ({ getFlags: vi.fn() }));

const DEFAULTS: FeatureFlags = { showCard: "poster", signUp: true, announcement: null };

const answer = (flags: Partial<FeatureFlags>): void => {
    vi.mocked(getFlags).mockResolvedValue({ ...DEFAULTS, ...flags });
};

// Lets the answer of the request in progress come.
const settle = async (): Promise<void> => {
    await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
    });
};

// Each test reads a polling of its own: the module keeps one on `globalThis`.
const loadModule = async (): Promise<typeof import("../..")> => {
    delete (globalThis as { featureFlagsPolling?: unknown }).featureFlagsPolling;
    vi.resetModules();
    return await import("../..");
};

describe("lib/featureFlags", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.mocked(getFlags).mockReset();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("reads the default until the first answer, then the value of the server", async () => {
        answer({ showCard: "backdrop" });
        const { useFeatureFlag } = await loadModule();

        const { result } = renderHook(() => useFeatureFlag("showCard"));
        expect(result.current).toBe("poster");

        await settle();
        expect(result.current).toBe("backdrop");
    });

    it("re-renders a reader only when its own flag changes", async () => {
        answer({ signUp: false });
        const { useFeatureFlag } = await loadModule();
        const render = vi.fn();

        renderHook(() => {
            render();
            return useFeatureFlag("showCard");
        });
        await settle();

        expect(render).toHaveBeenCalledOnce();
    });

    it("gives the value of the moment to a one-off read", async () => {
        answer({ announcement: "Maintenance tonight" });
        const { getFeatureFlag, useFeatureFlag } = await loadModule();
        expect(getFeatureFlag("announcement")).toBeNull();

        renderHook(() => useFeatureFlag("showCard"));
        await settle();

        expect(getFeatureFlag("announcement")).toBe("Maintenance tonight");
    });

    it("asks the server for the flags through lib/api", async () => {
        answer({});
        const { useFeatureFlag } = await loadModule();

        renderHook(() => useFeatureFlag("signUp"));
        await settle();

        expect(getFlags).toHaveBeenCalledWith({});
    });
});
