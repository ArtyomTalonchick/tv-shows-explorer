import { act, renderHook } from "@testing-library/react";
import { featureFlagsSchema, type FeatureFlags } from "@tv-shows-explorer/shared";
import type { FeatureFlagsConfig } from "../..";

const DEFAULTS: FeatureFlags = { showCard: "poster", signUp: true, announcement: null };

const getFlags = vi.fn<() => Promise<FeatureFlags>>();
const stopWatching = vi.fn();
const watchFlags = vi.fn<FeatureFlagsConfig["watchFlags"]>(() => stopWatching);

const answer = (flags: Partial<FeatureFlags>): void => {
    getFlags.mockResolvedValue({ ...DEFAULTS, ...flags });
};

// Hands values in as a delivery does: through the setter the first reader gave `watchFlags`.
const deliver = (flags: Partial<FeatureFlags>): void => {
    const setFlags = watchFlags.mock.lastCall?.[0];
    if (!setFlags) {
        throw new Error("No reader has started the delivery");
    }
    act(() => setFlags({ ...DEFAULTS, ...flags }));
};

// Lets the answer of the request in progress come.
const settle = async (): Promise<void> => {
    await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
    });
};

// A fresh module: it keeps its config and its store on `globalThis`.
const loadBareModule = async (): Promise<typeof import("../..")> => {
    delete (globalThis as { featureFlagsConfig?: unknown }).featureFlagsConfig;
    delete (globalThis as { flagsStoreState?: unknown }).flagsStoreState;
    vi.resetModules();
    return await import("../..");
};

// Each test reads a store of its own, configured as the app configures it.
const loadModule = async (): Promise<typeof import("../..")> => {
    const module = await loadBareModule();
    module.configureFeatureFlags({ getFlags, watchFlags, schema: featureFlagsSchema, defaults: DEFAULTS });
    return module;
};

describe("lib/featureFlags", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        getFlags.mockReset();
        watchFlags.mockClear();
        stopWatching.mockClear();
        localStorage.clear();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("throws on a read before the app configures it", async () => {
        const { getFeatureFlag } = await loadBareModule();

        expect(() => getFeatureFlag("signUp")).toThrow("not configured");
    });

    it("reads the default until values are delivered, then those values", async () => {
        const { useFeatureFlag } = await loadModule();

        const { result } = renderHook(() => useFeatureFlag("showCard"));
        expect(result.current).toBe("poster");

        deliver({ showCard: "backdrop" });
        expect(result.current).toBe("backdrop");
    });

    it("re-renders a reader only when its own flag changes", async () => {
        const { useFeatureFlag } = await loadModule();
        const render = vi.fn();

        renderHook(() => {
            render();
            return useFeatureFlag("showCard");
        });
        deliver({ signUp: false });

        expect(render).toHaveBeenCalledOnce();
    });

    it("gives the value of the moment to a one-off read", async () => {
        const { getFeatureFlag, useFeatureFlag } = await loadModule();
        expect(getFeatureFlag("announcement")).toBeNull();

        renderHook(() => useFeatureFlag("showCard"));
        deliver({ announcement: "Maintenance tonight" });

        expect(getFeatureFlag("announcement")).toBe("Maintenance tonight");
    });

    it("starts watching with the first reader and stops with the last one", async () => {
        const { useFeatureFlag } = await loadModule();

        const first = renderHook(() => useFeatureFlag("signUp"));
        const second = renderHook(() => useFeatureFlag("showCard"));
        expect(watchFlags).toHaveBeenCalledOnce();

        first.unmount();
        expect(stopWatching).not.toHaveBeenCalled();

        second.unmount();
        expect(stopWatching).toHaveBeenCalledOnce();
    });

    it("asks for the flags with the getFlags of its config on a refresh", async () => {
        answer({ signUp: false });
        const { getFeatureFlag, refreshFeatureFlags } = await loadModule();

        await refreshFeatureFlags();

        expect(getFlags).toHaveBeenCalledOnce();
        expect(getFeatureFlag("signUp")).toBe(false);
    });

    it("keeps the last values when a refresh fails", async () => {
        getFlags.mockRejectedValue(new Error("offline"));
        const { getFeatureFlag, refreshFeatureFlags, useFeatureFlag } = await loadModule();
        renderHook(() => useFeatureFlag("signUp"));
        deliver({ signUp: false });

        await refreshFeatureFlags();

        expect(getFeatureFlag("signUp")).toBe(false);
    });

    it("starts from the values kept from the last visit, before the first answer", async () => {
        localStorage.setItem("featureFlags", JSON.stringify({ ...DEFAULTS, announcement: "Maintenance tonight" }));
        const { useFeatureFlag } = await loadModule();

        const { result } = renderHook(() => useFeatureFlag("announcement"));

        expect(result.current).toBe("Maintenance tonight");
    });

    it("keeps the values delivered for the next start", async () => {
        const { useFeatureFlag } = await loadModule();

        renderHook(() => useFeatureFlag("signUp"));
        deliver({ signUp: false });

        expect(JSON.parse(localStorage.getItem("featureFlags") ?? "null")).toEqual({ ...DEFAULTS, signUp: false });
    });

    it.each([
        ["a value the schema refuses", JSON.stringify({ ...DEFAULTS, showCard: "grid", signUp: false })],
        ["a text that is not JSON", "{not json"],
    ])("starts from the defaults when the stored values are %s", async (_case, stored) => {
        localStorage.setItem("featureFlags", stored);
        const { getFeatureFlag } = await loadModule();

        expect(getFeatureFlag("signUp")).toBe(true);
        expect(getFeatureFlag("showCard")).toBe("poster");
    });

    it("loads the flags only on the first answer, even with values kept", async () => {
        localStorage.setItem("featureFlags", JSON.stringify({ ...DEFAULTS, showCard: "backdrop" }));
        answer({ showCard: "backdrop" });
        const { ensureFeatureFlags } = await loadModule();
        const loaded = vi.fn();

        void (async (): Promise<void> => {
            await ensureFeatureFlags();
            loaded();
        })();
        expect(loaded).not.toHaveBeenCalled();

        await settle();
        expect(loaded).toHaveBeenCalledOnce();
    });
});
