import { analyticsState } from "../analyticsState";
import type { TrackedEvent } from "../TrackedEvent";

// The most events the queue keeps while the server cannot be reached: past it, the oldest are dropped.
const MAX_QUEUED = 500;

// Puts an event at the end of the queue.
export const pushToQueue = (event: TrackedEvent): void => {
    analyticsState.queue = [...analyticsState.queue, event].slice(-MAX_QUEUED);
};

// Puts a batch that failed back at the front of the queue, to be sent again first.
export const putBackInQueue = (events: TrackedEvent[]): void => {
    analyticsState.queue = [...events, ...analyticsState.queue].slice(-MAX_QUEUED);
};

// Takes at most `count` of the oldest events out of the queue.
export const takeFromQueue = (count: number): TrackedEvent[] => {
    const taken = analyticsState.queue.slice(0, count);
    analyticsState.queue = analyticsState.queue.slice(count);
    return taken;
};
