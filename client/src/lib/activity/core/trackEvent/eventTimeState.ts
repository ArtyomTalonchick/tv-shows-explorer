const globalStore = globalThis as typeof globalThis & {
    activityEventTimeState?: { last: number };
};

// The time of the last event the tab tracked, in ms since the epoch; 0 before the first one. It lives on `globalThis`,
// so the app keeps one however its modules are loaded.
globalStore.activityEventTimeState ??= { last: 0 };
export const eventTimeState = globalStore.activityEventTimeState;
