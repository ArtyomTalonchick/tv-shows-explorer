import { useParams } from "react-router";
import { reloadUserHistory } from "./_tasks/reloadUserHistory";

type UsePresenterResult = {
    // Reads the history again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const handleRetry = () => void reloadUserHistory(id);

    return { onRetry: handleRetry };
};
