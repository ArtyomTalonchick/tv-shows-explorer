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
import { trackEvent } from "~/lib/activity";
import type { PresentChange } from "~/types/PresentChange";
import { hasShows } from "~/utils/search/hasShows";
import { getFailureReason } from "./getFailureReason";
import { requestShows } from "./requestShows";
import { startLateTimer } from "./startLateTimer";

// Puts each change into the store at once: the way of a caller with no `present`, and of a change with nothing to show.
const presentAtOnce: PresentChange = async (change) => {
    change();
};

type LoadShowsOptions = {
    // What a failure of the request does. `showError`: it is kept as a failed answer, which the results show with
    // Retry, and the task does not reject. `keepShown`: the found shows stay on screen, their genre and page are asked
    // again, and the task rejects, so the caller can say so; with no found shows on screen it does as `showError`.
    onFailure?: "showError" | "keepShown";
    // When the answer is marked late. `afterDelay`: once it has taken too long, through `present`. `atOnce`: as the
    // request starts, straight into the store, for a caller whose change is on screen already: found shows of the
    // query go under card skeletons with no wait.
    markLate?: "afterDelay" | "atOnce";
    // The UI side's way to show what changes on screen — the skeletons of a late answer, the answer, a failure, the
    // shown results brought back: each store change goes through it, inside a view transition, say. Without it, each
    // goes into the store at once.
    present?: PresentChange;
};

// Asks the server for the query, the genre and the page of the search store, a page as long as the cards of the
// showCard flag fill, and keeps the answer there. The latest call wins: it cancels the request on its way, and an
// answer to a request no longer current is dropped. Found shows stay on screen while it loads, until the answer is
// late; an empty or failed answer does not. Found shows, or that nothing was found, are tracked once they are on
// screen (`showsShown`), and so is a failure (`errorShown`).
export const loadShows = async ({
    onFailure = "showError",
    markLate = "afterDelay",
    present = presentAtOnce,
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

    // With no found shows kept on screen the loading state is there already, and nothing changes to show.
    const stopLateTimer = startLateTimer(markLate === "atOnce", () => {
        void showIfCurrent(markLateInStore, kept ? present : presentAtOnce);
    });

    try {
        const data = await requestShows({ query, genre, page, signal: controller.signal });
        stopLateTimer();
        await showIfCurrent(() => {
            finishRequestInStore({ query, data, failed: false });
            trackEvent("showsShown", { query, genre: data.genre, page: data.page, found: data.total });
        });
    } catch (error) {
        stopLateTimer();
        if (!isCurrent()) {
            return;
        }
        if (onFailure === "keepShown" && kept) {
            await showIfCurrent(() => keepShownInStore(kept.data));
            throw error;
        }
        await showIfCurrent(() => {
            finishRequestInStore({ query, data: null, failed: true });
            trackEvent("errorShown", { error: "showsNotLoaded", reason: getFailureReason(error) });
        });
    }
};
