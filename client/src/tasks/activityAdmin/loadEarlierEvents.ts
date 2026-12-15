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
} from "~/stores/activityHistoryStore";
import { requestLatest } from "./requestLatest";

// Reads the page of events before the oldest one shown of the user, by the admin token the admin area keeps, and puts
// it after them. A second call while one runs does nothing; choosing another user cancels it (`requestLatest`).
export const loadEarlierEvents = async (id: string): Promise<void> => {
    const before = getNext();
    // The first page is not shown yet, or the earlier events are on their way.
    const busy = getHistoryStatus() !== "loaded" || getEarlierStatus() === "loading";
    if (before === null || busy) {
        return;
    }
    await requestLatest({
        getRequest: getHistoryRequest,
        setRequest: setHistoryRequestInStore,
        setStatus: setEarlierStatusInStore,
        send: (signal) => getActivityUsersByIdEvents({ id, token: getToken(), before, signal }),
        keep: ({ events, next }) => {
            addEarlierEventsInStore(id, events, next);
            setEarlierStatusInStore("idle");
        },
    });
};
