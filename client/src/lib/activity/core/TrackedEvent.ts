// What the app tracks: the name of an event and what it tells.
export type TrackableEvent = {
    name: string;
    payload: unknown;
};

// An event as the activity module keeps it: what the app tracked, and what every event carries at that moment — the time in
// ms since the epoch, the session of the tab, the user and the flags.
export type TrackedEvent = TrackableEvent & {
    at: number;
    sessionId: string;
    userId: string | null;
    flags: Record<string, unknown>;
};
