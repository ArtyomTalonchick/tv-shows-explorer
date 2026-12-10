import type { AnalyticsEventsPage } from "@tv-shows-explorer/shared";
import { analyticsStore } from "~/routes/analytics/_stores/analyticsStore/analyticsStore";
import { ANONYMOUS } from "~/routes/analytics/constants";

// The most events one page holds.
const PAGE_SIZE = 50;

// One page of the events of a user, named by its id, or of the guests by `anonymous`: the newest first, starting
// after the event `before` names, or from the newest when it is null. One event more than the page is asked for, to
// know whether another page follows; `next` names the last event shown then.
export const listUserEvents = async (id: string, before: string | null): Promise<AnalyticsEventsPage> => {
    const userId = id === ANONYMOUS ? null : id;
    const stored = await analyticsStore.listEvents(userId, before, PAGE_SIZE + 1);
    const shown = stored.slice(0, PAGE_SIZE);
    return {
        events: shown.map(({ event }) => event),
        next: stored.length > PAGE_SIZE ? (shown.at(-1)?.id ?? null) : null,
    };
};
