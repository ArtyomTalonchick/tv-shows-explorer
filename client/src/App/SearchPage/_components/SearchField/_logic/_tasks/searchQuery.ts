import { askQueryInStore, getAnswer, getIsLoading, getAskedQuery, getSearchValue } from "~/stores/searchStore";
import { loadShows } from "~/tasks/search/loadShows";

// Searches for what the field holds, trimmed; the genre and the page start over. Called once typing has stopped, so
// it reads the field as it is then. An empty field asks nothing, and so does the query already searched for, unless
// its answer was dropped while typing (`changeQuery`) and no request is on its way.
export const searchQuery = async (): Promise<void> => {
    const next = getSearchValue().trim();
    const answered = getAnswer() !== null || getIsLoading();
    const asked = next === getAskedQuery() && answered;
    if (next === "" || asked) {
        return;
    }

    askQueryInStore(next);
    await loadShows();
};
