import type { TrackedEvent } from "../../TrackedEvent";
import { eventQueue } from "./eventQueue";

// The most events the queue keeps while the server cannot be reached: past it, the oldest are dropped.
const MAX_QUEUED = 500;

// Puts an event at the end of the queue.
export const pushToQueue = (event: TrackedEvent): void => {
    eventQueue.current = [...eventQueue.current, event].slice(-MAX_QUEUED);
};

// Puts a batch that failed back at the front of the queue, to be sent again first.
export const putBackInQueue = (events: TrackedEvent[]): void => {
    eventQueue.current = [...events, ...eventQueue.current].slice(-MAX_QUEUED);
};

// Removes the `count` oldest events from the queue.
export const removeOldestFromQueue = (count: number): void => {
    eventQueue.current = eventQueue.current.slice(count);
};
