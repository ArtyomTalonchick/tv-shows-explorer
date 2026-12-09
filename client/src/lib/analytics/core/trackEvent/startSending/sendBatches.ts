import { analyticsState } from "../../analyticsState";
import { putBackInQueue, takeFromQueue } from "../queue";

// Sends the oldest events of the queue as one batch; a batch that fails goes back to the front of the queue. Never
// rejects.
export const sendBatch = async (): Promise<void> => {
    const batch = takeFromQueue(analyticsState.maxBatch);
    if (batch.length === 0) {
        return;
    }
    try {
        await analyticsState.sendEvents(batch);
    } catch {
        putBackInQueue(batch);
    }
};

// Sends the whole queue at once, batch by batch, as the tab may be closing.
export const sendAllBatches = (): void => {
    const batchCount = Math.ceil(analyticsState.queue.length / analyticsState.maxBatch);
    Array.from({ length: batchCount }).forEach(() => void sendBatch());
};
