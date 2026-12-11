import { trackQueryTyped, trackSearchDone, trackSearchFailed } from "~/lib/activity";
import { askQueryInStore, getAnswer, getIsLoading, getAskedQuery, getSearchValue } from "~/stores/searchStore";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import type { PresentChange } from "~/types/PresentChange";

// Searches for what the field holds, trimmed; the genre and the page start over. Called once typing has stopped, so
// it reads the field as it is then. An empty field asks nothing, and so does the query already searched for, unless
// its answer was dropped while typing (`changeQuery`) and no request is on its way. What the search changes on
// screen goes through `present`, the UI side's way to show it. The query searched for is tracked as typed, and its
// answer once it is shown, the shows found or why it failed; an answer a later search took the place of is not.
export const searchQuery = async (present: PresentChange): Promise<void> => {
    const next = getSearchValue().trim();
    const answered = getAnswer() !== null || getIsLoading();
    const asked = next === getAskedQuery() && answered;
    if (next === "" || asked) {
        return;
    }

    trackQueryTyped(next);
    askQueryInStore(next);
    const loaded = await loadShows({ present });
    if (loaded?.data) {
        trackSearchDone(next, loaded.data.found);
    }
    if (loaded?.failure) {
        trackSearchFailed(next, loaded.failure);
    }
};
