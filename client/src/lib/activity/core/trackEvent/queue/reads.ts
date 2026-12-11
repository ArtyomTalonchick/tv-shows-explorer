import type { TrackedEvent } from "../../TrackedEvent";
import { eventQueue } from "./eventQueue";

// How many events wait to be sent.
export const getQueuedCount = (): number => {
    return eventQueue.current.length;
};

// At most `count` of the oldest events, the oldest first; the queue keeps them.
export const getOldestQueued = (count: number): TrackedEvent[] => {
    return eventQueue.current.slice(0, count);
};
