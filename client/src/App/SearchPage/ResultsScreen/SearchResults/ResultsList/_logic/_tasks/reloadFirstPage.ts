import { askPageInStore } from "~/stores/searchStore";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import type { PresentChange } from "~/types/PresentChange";

// Asks page 1 of the shown search again, as long as the cards now chosen by the showCard flag fill: the page size
// has changed with them. The shown cards go under skeletons of the new design at once; a failure shows as a failed
// answer with Retry, as a new search does.
export const reloadFirstPage = async (present: PresentChange): Promise<void> => {
    askPageInStore(1);
    await loadShows({ markLate: "atOnce", present });
};
