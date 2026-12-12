import type { ActivityEventsPage } from "@tv-shows-explorer/shared";
import { activityStore } from "~/routes/activity/_stores/activityStore/activityStore";

// The most events one page holds.
const PAGE_SIZE = 50;

// One page of the events of a user or a guest, named by its id: the newest first, starting
// after the event `before` names, or from the newest when it is null. One event more than the page is asked for, to
// know whether another page follows; `next` names the last event shown then.
export const listUserEvents = async (id: string, before: string | null): Promise<ActivityEventsPage> => {
    const stored = await activityStore.listEvents(id, before, PAGE_SIZE + 1);
    const shown = stored.slice(0, PAGE_SIZE);
    return {
        events: shown.map(({ event }) => event),
        next: stored.length > PAGE_SIZE ? (shown.at(-1)?.id ?? null) : null,
    };
};
