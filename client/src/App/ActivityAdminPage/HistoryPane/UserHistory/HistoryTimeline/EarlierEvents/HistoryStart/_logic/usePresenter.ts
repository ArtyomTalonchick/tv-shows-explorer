import { useEvents } from "~/stores/activityHistoryStore";

const MOMENT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// The line that ends the history, with when its first event happened: «The history starts here · 28 Nov, 18:40»;
// null for a history with no event.
export const usePresenter = (): string | null => {
    const first = useEvents().at(-1);

    if (first === undefined) {
        return null;
    }
    return `The history starts here · ${MOMENT.format(first.at)}`;
};
