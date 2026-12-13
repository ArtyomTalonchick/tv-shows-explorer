import type { FailureReason, ShowsPage } from "@tv-shows-explorer/shared";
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
import { hasShows } from "~/logic/search/hasShows";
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

// What a call showed: the found shows, or why it failed.
export type LoadedShows = { data: ShowsPage | null; failure: FailureReason | null };

// Asks the server for the query, the genre and the page of the search store, a page as long as the cards of the
// showCard flag fill, and keeps the answer there. The latest call wins: it cancels the request on its way, and an
// answer to a request no longer current is dropped. Found shows stay on screen while it loads, until the answer is
// late; an empty or failed answer does not. Found shows, or that nothing was found, are tracked once they are on
// screen (`showsShown`), and so is a failure (`errorShown`). Resolves to what it showed, or null when a later call took its place.
export const loadShows = async ({
    onFailure = "showError",
    markLate = "afterDelay",
    present = presentAtOnce,
}: LoadShowsOptions = {}): Promise<LoadedShows | null> => {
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
    // transition, say), when a later call has started. Resolves to whether the change was shown.
    const showIfCurrent = async (change: () => void, how = present): Promise<boolean> => {
        const state = { shown: false };
        await how(() => {
            if (isCurrent()) {
                change();
                state.shown = true;
            }
        });
        return state.shown;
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
        const loaded: LoadedShows = { data, failure: null };
        const shown = await showIfCurrent(() => finishRequestInStore({ query, data, failed: false }));
        if (shown) {
            trackEvent("showsShown", { query, genre: data.genre, page: data.page, found: data.total });
        }
        return shown ? loaded : null;
    } catch (error) {
        stopLateTimer();
        if (!isCurrent()) {
            return null;
        }
        if (onFailure === "keepShown" && kept) {
            await showIfCurrent(() => keepShownInStore(kept.data));
            throw error;
        }
        const failure = getFailureReason(error);
        const loaded: LoadedShows = { data: null, failure };
        const shown = await showIfCurrent(() => finishRequestInStore({ query, data: null, failed: true }));
        if (shown) {
            trackEvent("errorShown", { error: "showsNotLoaded", reason: failure });
        }
        return shown ? loaded : null;
    }
};
