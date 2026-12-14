import { useEarlierStatus, useNext } from "~/stores/activityHistoryStore";

// What the end of the history shows: the mark that loads the earlier events once it is scrolled to, their loading,
// their failure, or the start of the history when its first event is shown.
export type EarlierContent = "more" | "loading" | "failed" | "end";

// The end of the history, by whether it has earlier events and where they are.
export const usePresenter = (): EarlierContent => {
    const next = useNext();
    const status = useEarlierStatus();

    if (next === null) {
        return "end";
    }
    return status === "idle" ? "more" : status;
};
