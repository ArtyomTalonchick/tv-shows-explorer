const globalStore = globalThis as typeof globalThis & {
    analyticsSendingState?: { scheduled: boolean; busy: boolean };
};

// The state of the queue's sending: `scheduled` — its timer and its listener are set, by the first event; `busy` — a
// batch of the interval is on its way, and the next one waits for it. It lives on `globalThis`, so the app schedules one
// sending however its modules are loaded.
globalStore.analyticsSendingState ??= { scheduled: false, busy: false };
export const sendingState = globalStore.analyticsSendingState;
