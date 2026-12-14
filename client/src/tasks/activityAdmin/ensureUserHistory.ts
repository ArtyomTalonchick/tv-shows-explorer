import { getActivityUsersByIdEvents } from "~/lib/api";
import {
    clearHistoriesInStore,
    getHistoriesToken,
    getHistoryById,
    getHistoryRequest,
    setEarlierStatusInStore,
    setHistoriesTokenInStore,
    setHistoryInStore,
    setHistoryRequestInStore,
    setHistoryStatusInStore,
    setShownIdInStore,
} from "~/stores/activityHistoryStore";

type EnsureUserHistoryParams = {
    // The id of a user or of a guest.
    id: string;
    // The admin token of the link the page was opened by.
    token: string;
};

// The histories read by another admin link are forgotten: that link reads them again.
const forgetHistoriesOfOtherToken = (token: string): void => {
    if (token === getHistoriesToken()) {
        return;
    }
    clearHistoriesInStore();
    setShownIdInStore(null);
    setHistoriesTokenInStore(token);
};

// Shows the history of a user or of a guest: one read before at once, with no request; otherwise it reads the first
// page of their events. The latest call wins: choosing another user cancels the request on its way, the earlier
// events of the last one too, and an answer or a failure of a request no longer current changes nothing. A failed
// history is not kept, so Retry reads it again.
export const ensureUserHistory = async ({ id, token }: EnsureUserHistoryParams): Promise<void> => {
    forgetHistoriesOfOtherToken(token);
    getHistoryRequest()?.abort();
    setEarlierStatusInStore("idle");
    if (getHistoryById(id) !== null) {
        setHistoryRequestInStore(null);
        setShownIdInStore(id);
        setHistoryStatusInStore("loaded");
        return;
    }
    const controller = new AbortController();
    setHistoryRequestInStore(controller);
    setHistoryStatusInStore("loading");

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
        setHistoryInStore(id, { events, next });
        setShownIdInStore(id);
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
