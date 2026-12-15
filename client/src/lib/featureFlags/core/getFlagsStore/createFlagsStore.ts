import { readStoredValue, storeValue } from "~/lib/localStore";
import { repeatWhileVisible } from "~/lib/pageVisibility";
import type { FeatureFlagsConfig } from "../config";
import { isShallowEqual } from "./isShallowEqual";

// Where the browser keeps the last values of the flags, to start from them on the next visit.
const STORED_FLAGS_KEY = "featureFlags";

// The values of the flags, read as `useSyncExternalStore` reads a store.
export type FlagsStore = {
    subscribe: (onChange: () => void) => () => void;
    getSnapshot: () => Record<string, unknown>;
    // Asks for the values now, whoever subscribes, and resolves when the answer is read; never rejects.
    refresh: () => Promise<void>;
    // Resolves when the first answer is read, or has failed and left the values it started from: asks for it if no
    // one has, and waits for it if it is on its way. Never rejects.
    ready: () => Promise<void>;
};

type FlagsStoreState = {
    listeners: Set<() => void>;
    values: Record<string, unknown>;
    stopPolling: (() => void) | null;
    // The first request, kept for `ready`.
    firstAnswer: Promise<void> | null;
};

// The values of the flags, polled with `getFlags` while anyone reads them: the first reader starts the polling, the
// last one stops it. Until the first answer, the values kept from the last visit, or `defaults` when none are kept or
// the schema refuses them. Each answer is kept for the next visit; a failed request keeps the last values, and an
// answer equal to them keeps the same object, so a reader sees a change only when there is one.
export const createFlagsStore = ({ getFlags, schema, defaults, pollInterval }: FeatureFlagsConfig): FlagsStore => {
    const state: FlagsStoreState = {
        listeners: new Set(),
        values: readStoredValue(STORED_FLAGS_KEY, schema, defaults),
        stopPolling: null,
        firstAnswer: null,
    };

    const load = async (): Promise<void> => {
        try {
            const next = await getFlags();
            storeValue(STORED_FLAGS_KEY, next);
            if (!isShallowEqual(state.values, next)) {
                state.values = next;
                state.listeners.forEach((onChange) => onChange());
            }
        } catch {
            // A failed request keeps the last values and waits for the next one.
        }
    };

    const ask = (): Promise<void> => {
        const asked = load();
        state.firstAnswer ??= asked;
        return asked;
    };

    const unsubscribe = (onChange: () => void): void => {
        state.listeners.delete(onChange);
        if (state.listeners.size === 0) {
            state.stopPolling?.();
            state.stopPolling = null;
        }
    };

    const subscribe = (onChange: () => void): (() => void) => {
        state.listeners.add(onChange);
        if (state.listeners.size === 1) {
            state.stopPolling = repeatWhileVisible(() => void ask(), pollInterval);
        }
        return (): void => unsubscribe(onChange);
    };

    return {
        subscribe,
        getSnapshot: () => state.values,
        refresh: ask,
        ready: () => state.firstAnswer ?? ask(),
    };
};
