import { getActivityConfig } from "../../config";
import { getOldestQueued, putBackInQueue, removeOldestFromQueue } from "../queue";
import { filterValidEvents } from "./filterValidEvents";

// Sends the oldest events of the queue as one batch, those the schema refuses dropped; a batch that fails goes back
// to the front of the queue. Never rejects once the activity module is configured, as it is before the first event.
export const sendBatch = async (): Promise<void> => {
    const { maxBatch, sendEvents } = getActivityConfig();
    const batch = getOldestQueued(maxBatch);
    if (batch.length === 0) {
        return;
    }
    removeOldestFromQueue(batch.length);
    const valid = filterValidEvents(batch);
    if (valid.length === 0) {
        return;
    }
    try {
        await sendEvents(valid);
    } catch {
        putBackInQueue(batch);
    }
};
