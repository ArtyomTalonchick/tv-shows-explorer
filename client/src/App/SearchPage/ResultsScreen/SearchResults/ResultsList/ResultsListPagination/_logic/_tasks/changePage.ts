import { useSearchStore } from "~/stores/useSearchStore";
import { loadShows } from "~/tasks/search/loadShows";
import type { PresentChange } from "~/types/PresentChange";

// Shows another page of the found shows of the genre. The page is marked at once; the answer goes into the store
// through `present`, the UI side's way to show it. If the page fails to load, the shown page comes back, and the task
// rejects as `loadShows` does.
export const changePage = async (page: number, present: PresentChange): Promise<void> => {
    useSearchStore.setState({ page });
    await loadShows({ keepShown: true, present });
};
