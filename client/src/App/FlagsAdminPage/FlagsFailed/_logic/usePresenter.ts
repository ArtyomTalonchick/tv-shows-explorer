import { recheckFlagsToken } from "./_tasks/recheckFlagsToken";

type UsePresenterResult = {
    // Checks the token of the link again.
    onRetry: () => void;
};

export const usePresenter = (): UsePresenterResult => {
    const handleRetry = () => void recheckFlagsToken();

    return { onRetry: handleRetry };
};
