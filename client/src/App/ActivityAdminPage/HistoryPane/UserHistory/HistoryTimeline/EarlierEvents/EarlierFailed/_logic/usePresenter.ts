import { useParams } from "react-router";
import { loadEarlierEvents } from "~/tasks/activityAdmin/loadEarlierEvents";

type UsePresenterResult = {
    // Reads the earlier events again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    // The history shows only with an id in the address.
    const { id = "" } = useParams();
    const handleRetry = () => void loadEarlierEvents(id);

    return { onRetry: handleRetry };
};
