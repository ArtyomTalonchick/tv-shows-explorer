import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { checkFlagsToken } from "./_tasks/checkFlagsToken";

// What the page shows below its title: skeletons while the token is checked, then the flags, or why there are none.
export type FlagsContent = "checking" | "list" | "invalid";

type UsePresenterResult = {
    // `null` when the check fails.
    content: FlagsContent | null;
};

// The token comes in the hash of the link, `#token=…`, so it is neither sent with the page nor put in a `Referer`.
// It is checked when the page opens, and again when another link is opened in the same tab: a new hash does not
// reload the page.
export const usePresenter = (): UsePresenterResult => {
    const { hash } = useLocation();
    const token = new URLSearchParams(hash.slice(1)).get("token") ?? "";
    const [content, setContent] = useState<FlagsContent | null>("checking");

    useEffect(() => {
        void (async (): Promise<void> => {
            try {
                const isValid = await checkFlagsToken(token);
                setContent(isValid ? "list" : "invalid");
            } catch {
                setContent(null);
            }
        })();
    }, [token]);

    return { content };
};
