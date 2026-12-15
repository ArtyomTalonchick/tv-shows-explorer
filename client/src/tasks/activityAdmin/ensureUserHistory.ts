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
import { requestLatest } from "./requestLatest";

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
// page of their events. The latest call wins (`requestLatest`): choosing another user cancels the request on its way,
// the earlier events of the last one too; a history read before cancels it as well. A failed history is not kept, so
// Retry reads it again.
export const ensureUserHistory = async ({ id, token }: EnsureUserHistoryParams): Promise<void> => {
    forgetHistoriesOfOtherToken(token);
    setEarlierStatusInStore("idle");
    if (getHistoryById(id) !== null) {
        getHistoryRequest()?.abort();
        setHistoryRequestInStore(null);
        setShownIdInStore(id);
        setHistoryStatusInStore("loaded");
        return;
    }
    await requestLatest({
        getRequest: getHistoryRequest,
        setRequest: setHistoryRequestInStore,
        setStatus: setHistoryStatusInStore,
        send: (signal) => getActivityUsersByIdEvents({ id, token, before: null, signal }),
        keep: (history) => {
            setHistoryInStore(id, history);
            setShownIdInStore(id);
            setHistoryStatusInStore("loaded");
        },
    });
};
