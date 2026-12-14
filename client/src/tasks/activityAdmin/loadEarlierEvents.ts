import { getActivityUsersByIdEvents } from "~/lib/api";
import { getToken } from "~/stores/adminStore";
import {
    addEarlierEventsInStore,
    getEarlierStatus,
    getHistoryRequest,
    getHistoryStatus,
    getNext,
    setEarlierStatusInStore,
    setHistoryRequestInStore,
    setNextInStore,
} from "~/stores/activityHistoryStore";

// Reads the page of events before the oldest one shown of the user, by the admin token the admin area keeps, and puts
// it after them. A second call while one runs does nothing; choosing another user cancels it.
export const loadEarlierEvents = async (id: string): Promise<void> => {
    const before = getNext();
    // The first page is not shown yet, or the earlier events are on their way.
    const busy = getHistoryStatus() !== "loaded" || getEarlierStatus() === "loading";
    if (before === null || busy) {
        return;
    }
    const controller = new AbortController();
    setHistoryRequestInStore(controller);
    setEarlierStatusInStore("loading");

    const isCurrent = (): boolean => getHistoryRequest() === controller;
    try {
        const { events, next } = await getActivityUsersByIdEvents({
            id,
            token: getToken(),
            before,
            signal: controller.signal,
        });
        if (!isCurrent()) {
            return;
        }
        addEarlierEventsInStore(events);
        setNextInStore(next);
        setEarlierStatusInStore("idle");
        setHistoryRequestInStore(null);
    } catch {
        if (!isCurrent()) {
            return;
        }
        setEarlierStatusInStore("failed");
        setHistoryRequestInStore(null);
    }
};
