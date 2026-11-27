import { useSearchStore } from "~/stores/useSearchStore";
import { loadShows } from "~/tasks/search/loadShows";
import type { PresentChange } from "~/types/PresentChange";

// Shows the found shows of a genre from page 1. The selected genre again resets the filter, as «All» does. The genre
// is marked at once; the answer goes into the store through `present`, the UI side's way to show it. If the shows
// fail to load, the shown genre and page come back, and the task rejects as `loadShows` does.
export const selectGenre = async (next: string | null, present: PresentChange): Promise<void> => {
    const { genre } = useSearchStore.getState();
    useSearchStore.setState({ genre: next === genre ? null : next, page: 1 });
    await loadShows({ keepShown: true, present });
};
