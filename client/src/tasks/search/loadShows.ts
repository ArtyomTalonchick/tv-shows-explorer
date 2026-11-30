import {
    finishRequestInStore,
    getAnswer,
    getAskedGenre,
    getAskedPage,
    getAskedQuery,
    getRequest,
    keepShownInStore,
    markLateInStore,
    startRequestInStore,
} from "~/stores/searchStore";
import type { PresentChange } from "~/types/PresentChange";
import { hasShows } from "./hasShows";
import { searchShows } from "./searchShows";

// How long an answer may take before the results show that it loads: a faster one replaces them with no skeletons
// between. Tuned by hand, with the network throttled in DevTools.
const LATE_ANSWER_DELAY = 200;

type LoadShowsOptions = {
    // A failure keeps the found shows on screen and brings back their genre and page, and the task rejects, so the
    // caller can say so: another genre or page that did not load. Without it, or with no found shows on screen, a
    // failure is kept as a failed answer, which the results show with Retry, and the task does not reject.
    keepShown?: boolean;
    // The UI side's way to show a found answer: the store change goes through it, inside a view transition, say.
    // Without it, the answer goes into the store at once.
    present?: PresentChange;
};

// Asks the server for the query, the genre and the page of the search store, and keeps the answer there. The latest
// call wins: it cancels the request on its way, and an answer to a request no longer current is dropped. Found shows
// stay on screen while it loads, until the answer is late; an empty or failed answer does not.
export const loadShows = async ({ keepShown = false, present }: LoadShowsOptions = {}): Promise<void> => {
    const query = getAskedQuery();
    const genre = getAskedGenre();
    const page = getAskedPage();
    getRequest()?.abort();

    const controller = new AbortController();
    const answer = getAnswer();
    const kept = hasShows(answer) ? answer : null;
    startRequestInStore(controller, kept);

    const isCurrent = (): boolean => getRequest() === controller;
    const lateTimer = setTimeout(() => {
        if (isCurrent()) {
            markLateInStore();
        }
    }, LATE_ANSWER_DELAY);

    try {
        const data = await searchShows({ query, genre, page }, controller.signal);
        // Stopped as soon as the answer is here, so `present` does not meet the skeletons on its way.
        clearTimeout(lateTimer);
        // Asked inside: `present` may run it later (a view transition, a frame later), when a later call has started.
        const show = (): void => {
            if (isCurrent()) {
                finishRequestInStore({ query, data, failed: false });
            }
        };
        if (present === undefined) {
            show();
            return;
        }
        await present(show);
    } catch (error) {
        clearTimeout(lateTimer);
        if (!isCurrent()) {
            return;
        }
        if (keepShown && kept) {
            keepShownInStore(kept.data);
            throw error;
        }
        finishRequestInStore({ query, data: null, failed: true });
    }
};
