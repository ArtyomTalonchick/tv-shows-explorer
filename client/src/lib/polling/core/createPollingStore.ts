import { isShallowEqual } from "~/utils/objects/isShallowEqual";
import { pollWhileVisible } from "./pollWhileVisible";

type PollingStoreOptions<T> = {
    load: () => Promise<T>;
    // How often to ask, in ms.
    interval: number;
    // The value read until the first answer.
    initial: T;
};

// A value kept up to date by asking for it again and again, read as `useSyncExternalStore` reads a store.
export type PollingStore<T> = {
    subscribe: (onChange: () => void) => () => void;
    getSnapshot: () => T;
    // Asks now, whoever subscribes, and resolves when the answer is read; never rejects.
    refresh: () => Promise<void>;
};

type PollingStoreState<T> = {
    listeners: Set<() => void>;
    snapshot: T;
    stopPolling: (() => void) | null;
};

// A value polled with `load` while anyone subscribes (`pollWhileVisible`): the first subscriber starts the polling,
// the last one stops it. A failed request keeps the last value, and an answer equal to it keeps the same object, so
// a reader sees a change only when there is one. `refresh` asks at once, between the polls.
export const createPollingStore = <T extends object>({
    load,
    interval,
    initial,
}: PollingStoreOptions<T>): PollingStore<T> => {
    const state: PollingStoreState<T> = { listeners: new Set(), snapshot: initial, stopPolling: null };

    const poll = async (): Promise<void> => {
        try {
            const next = await load();
            if (!isShallowEqual(state.snapshot, next)) {
                state.snapshot = next;
                state.listeners.forEach((onChange) => onChange());
            }
        } catch {
            // A failed request keeps the last value and waits for the next one.
        }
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
            state.stopPolling = pollWhileVisible(() => void poll(), interval);
        }
        return (): void => unsubscribe(onChange);
    };

    return { subscribe, getSnapshot: () => state.snapshot, refresh: poll };
};
