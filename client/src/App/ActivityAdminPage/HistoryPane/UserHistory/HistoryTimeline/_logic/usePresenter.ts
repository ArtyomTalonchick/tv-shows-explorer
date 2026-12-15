import { useState } from "react";
import { useEvents, useHistoryStatus } from "~/stores/activityHistoryStore";
import type { HistoryDay } from "../types";
import { groupHistory } from "./_utils/groupHistory";

// How the history shows: as it is, or dimmed while the history of another user is read, until it comes.
export type TimelineLook = "shown" | "dimmed";

type UsePresenterResult = {
    // The days of the history shown, newest first.
    days: HistoryDay[];
    look: TimelineLook;
};

// The days of the history read, newest first.
export const usePresenter = (): UsePresenterResult => {
    const events = useEvents();
    const status = useHistoryStatus();
    // The moment the history is first shown: today and yesterday are told from it.
    const [now] = useState(Date.now);

    return { days: groupHistory(events, now), look: status === "loading" ? "dimmed" : "shown" };
};
