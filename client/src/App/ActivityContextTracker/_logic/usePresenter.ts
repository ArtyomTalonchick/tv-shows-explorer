import { useEffect } from "react";
import { useLocation } from "react-router";
import { setContext } from "~/lib/activity";
import { useAllFeatureFlags } from "~/lib/featureFlags";

// The start of the addresses of the admin area: its pages are the owner's, and set no context, so the owner's tab starts
// no session.
const ADMIN_PREFIX = "/admin";

// Sets the context of the events on the first render and on every change of the path or of a flag, except on the pages
// of the admin area.
export const usePresenter = (): void => {
    const { pathname } = useLocation();
    const flags = useAllFeatureFlags();

    useEffect(() => {
        if (pathname.startsWith(ADMIN_PREFIX)) {
            return;
        }
        setContext({ path: pathname, flags });
    }, [pathname, flags]);
};
