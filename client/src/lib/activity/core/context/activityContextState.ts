// The context of the events: the page, by its address, and the value of every flag. The activity module knows no flag:
// it only tells which values changed.
export type ActivityContext = {
    path: string;
    flags: Record<string, unknown>;
};

const globalStore = globalThis as typeof globalThis & {
    activityContextState?: { current: ActivityContext | null; sent: ActivityContext | null };
};

// The context of the events: `current` — the one of this moment, `null` until the app configures the activity module;
// `sent` — the one the queue last got, `null` until the first event of a load of the tab. It lives on `globalThis`, so
// the app keeps one however its modules are loaded.
globalStore.activityContextState ??= { current: null, sent: null };
export const activityContextState = globalStore.activityContextState;
