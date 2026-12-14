const globalStore = globalThis as typeof globalThis & {
    activityTabHiddenState?: { listening: boolean; since: number | null };
};

// Whether the listener of the tab's visibility is set (`listenToReturns`), and since when the tab is hidden: `null`
// while it is shown. It lives on `globalThis`, so the app sets one listener however its modules are loaded.
globalStore.activityTabHiddenState ??= { listening: false, since: null };
export const tabHiddenState = globalStore.activityTabHiddenState;
