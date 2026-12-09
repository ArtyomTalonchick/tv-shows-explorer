import { analyticsState } from "../../analyticsState";
import { sendAllBatches, sendBatch } from "./sendBatches";

// How often the events are sent, in ms.
const SEND_INTERVAL = 5000;

// Starts sending the queue, once: a batch every `SEND_INTERVAL` while there is anything to send, one at a time, and
// everything at once when the tab is hidden, as it may be closing.
export const startSending = (): void => {
    if (analyticsState.sendingStarted) {
        return;
    }
    analyticsState.sendingStarted = true;

    const sendNext = async (): Promise<void> => {
        if (analyticsState.sending) {
            return;
        }
        analyticsState.sending = true;
        await sendBatch();
        analyticsState.sending = false;
    };

    const sendOnHide = (): void => {
        if (document.visibilityState === "hidden") {
            sendAllBatches();
        }
    };

    setInterval(() => void sendNext(), SEND_INTERVAL);
    document.addEventListener("visibilitychange", sendOnHide);
};
