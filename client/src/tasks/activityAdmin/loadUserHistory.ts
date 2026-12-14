import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    getHistoryRequest,
    setEarlierStatusInStore,
    setEventsInStore,
    setHistoryRequestInStore,
    setHistoryStatusInStore,
    setNextInStore,
} from "~/stores/activityHistoryStore";

type LoadUserHistoryParams = {
    // The id of a user or of a guest.
    id: string;
    // The admin token of the link the page was opened by.
    token: string;
};

// Reads the history of a user or of a guest: the first page of their events. The latest call wins: choosing another
// user cancels the request on its way, the earlier events of the last one too, and an answer or a failure of a
// request no longer current changes nothing.
export const loadUserHistory = async ({ id, token }: LoadUserHistoryParams): Promise<void> => {
    getHistoryRequest()?.abort();
    const controller = new AbortController();
    setHistoryRequestInStore(controller);
    setHistoryStatusInStore("loading");
    setEarlierStatusInStore("idle");

    const isCurrent = (): boolean => getHistoryRequest() === controller;
    try {
        const { events, next } = await getActivityUsersByIdEvents({
            id,
            token,
            before: null,
            signal: controller.signal,
        });
        if (!isCurrent()) {
            return;
        }
        setEventsInStore(events);
        setNextInStore(next);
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
