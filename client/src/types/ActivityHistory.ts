import type { ActivityEvent } from "@tv-shows-explorer/shared";

// The history of a user or of a guest, as far as it is read.
export type ActivityHistory = {
    // The events, newest first.
    events: ActivityEvent[];
    // The `before` of the earlier events, the id of the oldest one read; null when the first event is read.
    next: string | null;
};
