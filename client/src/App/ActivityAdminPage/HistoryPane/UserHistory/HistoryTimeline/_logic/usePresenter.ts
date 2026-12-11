import { useState } from "react";
import { useEvents } from "~/stores/activityHistoryStore";
import type { HistoryDay } from "../types";
import { groupHistory } from "./groupHistory";

// The days of the history read, newest first.
export const usePresenter = (): HistoryDay[] => {
    const events = useEvents();
    // The moment the history is first shown: today and yesterday are told from it.
    const [now] = useState(Date.now);

    return groupHistory(events, now);
};
