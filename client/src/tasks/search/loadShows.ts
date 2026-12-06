import { getShows } from "~/lib/api";
import { getFeatureFlag, loadFeatureFlags } from "~/lib/featureFlags";
import {
    dropAnswerInStore,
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
import { getPerPage } from "~/logic/search/getPerPage";
import { hasShows } from "~/logic/search/hasShows";

// How long an answer may take before the results show that it loads: a faster one replaces them with no skeletons
// between. Tuned by hand, with the network throttled in DevTools.
const LATE_ANSWER_DELAY = 200;

// Puts each change into the store at once: the way of a caller with no `present`, and of a change with nothing to show.
const presentAtOnce: PresentChange = async (change) => {
    change();
};

type LoadShowsOptions = {
    // A failure keeps the found shows on screen and brings back their genre and page, and the task rejects, so the
    // caller can say so: another genre or page that did not load. Without it, or with no found shows on screen, a
    // failure is kept as a failed answer, which the results show with Retry, and the task does not reject.
    keepShown?: boolean;
    // The UI side's way to show what changes on screen — the skeletons of a late answer, the answer, a failure, the
    // shown results brought back: each store change goes through it, inside a view transition, say. Without it, each
    // goes into the store at once.
    present?: PresentChange;
    // The answer is late at once: found shows of the query go under card skeletons as the request starts, with no
    // `present` and no wait, as the change that asked for them is on screen already (another design of the cards).
    lateAtOnce?: boolean;
};

// Asks the server for the query, the genre and the page of the search store, a page as long as the cards of the
// showCard flag fill, and keeps the answer there. The latest call wins: it cancels the request on its way, and an
// answer to a request no longer current is dropped. Found shows stay on screen while it loads, until the answer is
// late; an empty or failed answer does not.
export const loadShows = async ({
    keepShown = false,
    present = presentAtOnce,
    lateAtOnce = false,
}: LoadShowsOptions = {}): Promise<void> => {
    const query = getAskedQuery();
    const genre = getAskedGenre();
    const page = getAskedPage();
    getRequest()?.abort();

    const controller = new AbortController();
    const answer = getAnswer();
    const kept = hasShows(answer) ? answer : null;
    startRequestInStore(controller);

    const isCurrent = (): boolean => getRequest() === controller;
    // Each change asks again whether this call is current: `present` may run it later (after a running view
    // transition, say), when a later call has started.
    const showIfCurrent = (change: () => void, how = present): Promise<void> => {
        return how(() => {
            if (isCurrent()) {
                change();
            }
        });
    };

    // An empty or a failed answer goes as the request starts: the results load until the answer.
    if (answer !== null && kept === null) {
        void showIfCurrent(dropAnswerInStore);
    }

    if (lateAtOnce) {
        markLateInStore();
    }
    // With no found shows kept on screen the loading state is there already, and nothing changes to show.
    const lateTimer = lateAtOnce
        ? undefined
        : setTimeout(() => {
              void showIfCurrent(markLateInStore, kept ? present : presentAtOnce);
          }, LATE_ANSWER_DELAY);

    try {
        // The page size depends on the cards of the flag: a search right after the start waits for its value, rather
        // than asking for a page of the default cards.
        await loadFeatureFlags();
        const perPage = getPerPage(getFeatureFlag("showCard"));
        const data = await getShows({ query, genre, page, perPage, signal: controller.signal });
        // Stopped as soon as the answer is here, so the answer does not meet the skeletons on its way.
        clearTimeout(lateTimer);
        await showIfCurrent(() => finishRequestInStore({ query, data, failed: false }));
    } catch (error) {
        clearTimeout(lateTimer);
        if (!isCurrent()) {
            return;
        }
        if (keepShown && kept) {
            await showIfCurrent(() => keepShownInStore(kept.data));
            throw error;
        }
        await showIfCurrent(() => finishRequestInStore({ query, data: null, failed: true }));
    }
};
