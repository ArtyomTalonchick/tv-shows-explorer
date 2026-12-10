import { getAnalyticsConfig } from "../../config";
import { getQueuedCount } from "../queue";
import { sendBatch } from "./sendBatch";

// Sends the whole queue at once, batch by batch, as the tab may be closing.
export const sendAllBatches = (): void => {
    const batchCount = Math.ceil(getQueuedCount() / getAnalyticsConfig().maxBatch);
    Array.from({ length: batchCount }).forEach(() => void sendBatch());
};
