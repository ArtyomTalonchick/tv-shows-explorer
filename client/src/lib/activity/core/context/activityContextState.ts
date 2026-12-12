// The context of the events, as the app sets it: the page, the flags or anything else, by name. The activity module
// knows none of its values: it only tells which of them changed.
export type ActivityContext = Record<string, unknown>;

const globalStore = globalThis as typeof globalThis & {
    activityContextState?: { sent: ActivityContext | null };
};

// The context last tracked, `null` until the first one of a load of the tab. It lives on `globalThis`, so the app keeps
// one however its modules are loaded.
globalStore.activityContextState ??= { sent: null };
export const activityContextState = globalStore.activityContextState;
