import { sendAllBatches } from "./sendAllBatches";
import { sendBatch } from "./sendBatch";
import { sendingState } from "./sendingState";

// How often the events are sent, in ms.
const SEND_INTERVAL = 5000;

// Schedules the sending of the queue, once: a batch every `SEND_INTERVAL` while there is anything to send, one at a
// time, and everything at once when the tab is hidden, as it may be closing.
export const scheduleSending = (): void => {
    if (sendingState.scheduled) {
        return;
    }
    sendingState.scheduled = true;

    const sendNext = async (): Promise<void> => {
        if (sendingState.busy) {
            return;
        }
        sendingState.busy = true;
        await sendBatch();
        sendingState.busy = false;
    };

    const sendOnHide = (): void => {
        if (document.visibilityState === "hidden") {
            sendAllBatches();
        }
    };

    setInterval(() => void sendNext(), SEND_INTERVAL);
    document.addEventListener("visibilitychange", sendOnHide);
};
