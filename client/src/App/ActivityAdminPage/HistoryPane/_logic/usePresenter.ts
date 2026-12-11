import { useParams } from "react-router";

// What the pane shows: what to do to see a history, or the history of the chosen user.
export type HistoryContent = "choose" | "history";

// The address says whether a user is chosen.
export const usePresenter = (): HistoryContent => {
    const { id } = useParams();

    return id === undefined ? "choose" : "history";
};
