import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { trackEvent } from "../../core/trackEvent/trackEvent";

type SearchDone = Pick<Extract<ActivityEvent, { name: "searchDone" }>, "name" | "payload">;

// Tracks a search that answered: the query and the number of the shows found for it, 0 when nothing was found.
export const trackSearchDone = (query: string, found: number): void => {
    const { name, payload }: SearchDone = { name: "searchDone", payload: { query, found } };
    trackEvent(name, payload);
};
