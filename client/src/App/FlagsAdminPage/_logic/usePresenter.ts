import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { checkFlagsToken } from "./_tasks/checkFlagsToken";

// Where the check of the token of the link is: the page shows the flags only to a valid one.
export type FlagsStatus = "checking" | "valid" | "denied" | "failed";

type UsePresenterResult = {
    status: FlagsStatus;
};

// The token comes in the hash of the link, `#token=…`, so it is neither sent with the page nor put in a `Referer`.
// It is checked when the page opens, and again when another link is opened in the same tab: a new hash does not
// reload the page.
export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();
    const token = new URLSearchParams(hash.slice(1)).get("token") ?? "";
    const [status, setStatus] = useState<FlagsStatus>("checking");

    useEffect(() => {
        void (async (): Promise<void> => {
            try {
                const isValid = await checkFlagsToken(token);
                setStatus(isValid ? "valid" : "denied");
            } catch {
                setStatus("failed");
            }
        })();
    }, [token]);

    return { status };
};
