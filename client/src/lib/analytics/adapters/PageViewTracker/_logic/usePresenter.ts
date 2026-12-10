import { useEffect } from "react";
import { useLocation } from "react-router";
import { trackPageViewed } from "./trackPageViewed";

export type PageViewTrackerProps = {
    // The start of the addresses not tracked: `/admin` leaves out every page of the admin area.
    untrackedPrefix: string;
};

// Tracks each page the tab opens, by its address: on the first render and on every change of the path.
export const usePresenter = ({ untrackedPrefix }: PageViewTrackerProps): void => {
    const { pathname } = useLocation();

    useEffect(() => {
        if (pathname.startsWith(untrackedPrefix)) {
            return;
        }
        trackPageViewed(pathname);
    }, [pathname, untrackedPrefix]);
};
