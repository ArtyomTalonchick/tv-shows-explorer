import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    getHistoryRequest,
    setEventsInStore,
    setHistoryRequestInStore,
    setHistoryStatusInStore,
} from "~/stores/activityHistoryStore";

type LoadUserHistoryParams = {
    // The id of a user or of a guest.
    id: string;
    // The admin token of the link the page was opened by.
    token: string;
};

// Reads the history of a user or of a guest: the first page of their events. The latest call wins: choosing another
// user cancels the request on its way, and an answer or a failure of a request no longer current changes nothing.
export const loadUserHistory = async ({ id, token }: LoadUserHistoryParams): Promise<void> => {
    getHistoryRequest()?.abort();
    const controller = new AbortController();
    setHistoryRequestInStore(controller);
    setHistoryStatusInStore("loading");

    const isCurrent = (): boolean => getHistoryRequest() === controller;
    try {
        const { events } = await getActivityUsersByIdEvents({ id, token, signal: controller.signal });
        if (!isCurrent()) {
            return;
        }
        setEventsInStore(events);
        setHistoryStatusInStore("loaded");
        setHistoryRequestInStore(null);
    } catch {
        if (!isCurrent()) {
            return;
        }
        setHistoryStatusInStore("failed");
        setHistoryRequestInStore(null);
    }
};
