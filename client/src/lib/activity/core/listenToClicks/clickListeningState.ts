const globalStore = globalThis as typeof globalThis & {
    activityClickListeningState?: { listening: boolean };
};

// Whether the click listener is set (`listenToClicks`). It lives on `globalThis`, so the app sets one listener however
// its modules are loaded.
globalStore.activityClickListeningState ??= { listening: false };
export const clickListeningState = globalStore.activityClickListeningState;
