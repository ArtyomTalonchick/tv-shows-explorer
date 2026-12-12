// The context of the events: the page, by its address, and the value of every flag. The activity module knows no flag:
// it only tells which values changed.
export type ActivityContext = {
    path: string;
    flags: Record<string, unknown>;
};

const globalStore = globalThis as typeof globalThis & {
    activityContextState?: { sent: ActivityContext | null };
};

// The context last tracked, `null` until the first one of a load of the tab. It lives on `globalThis`, so the app keeps
// one however its modules are loaded.
globalStore.activityContextState ??= { sent: null };
export const activityContextState = globalStore.activityContextState;
