// An event as the analytics keeps it: what the app tracked, and what every event carries at that moment — the time in
// ms since the epoch, the session of the tab, the user and the flags.
export type TrackedEvent = {
    name: string;
    payload: unknown;
    at: number;
    sessionId: string;
    userId: string | null;
    flags: Record<string, unknown>;
};
