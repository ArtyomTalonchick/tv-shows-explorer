import {
    dropAnswerInStore,
    forgetSearchInStore,
    getAnswer,
    getAskedQuery,
    getRequest,
    getSearchValue,
    setValueInStore,
} from "~/stores/searchStore";
import { hasShows } from "~/tasks/search/hasShows";
import type { PresentChange } from "~/types/PresentChange";

// Keeps what the field holds. A field emptied, or left with spaces only, stops the search at once: the request on its
// way is cancelled and the results are idle, so the same query typed back is a new search, not the old answer kept.
// Another query drops an empty or a failed answer, through `present`, the UI side's way to show it: the results load
// until typing stops and the query is asked. Found shows stay until the new answer.
export const changeQuery = (value: string, present: PresentChange): void => {
    setValueInStore(value);

    if (value.trim() === "") {
        getRequest()?.abort();
        forgetSearchInStore();
        return;
    }

    // An empty or a failed answer is on screen, and the field holds another query.
    const dropsAnswer = (): boolean => {
        const answer = getAnswer();
        return answer !== null && !hasShows(answer) && getSearchValue().trim() !== getAskedQuery();
    };
    if (dropsAnswer()) {
        // Asked again inside: `present` may run it later, when typing has gone on.
        void present(() => {
            if (dropsAnswer()) {
                dropAnswerInStore();
            }
        });
    }
};
