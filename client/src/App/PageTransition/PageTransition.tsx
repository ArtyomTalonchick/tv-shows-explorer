import type { FC, ReactNode } from "react";
import { ViewTransition } from "react";
import { ROUTE_CHANGE_TRANSITION } from "~/App/constants";

type PageTransitionProps = {
    // The page the boundary holds, one name per route: another name is another page.
    page: string;
    children: ReactNode;
};

// A React view transition boundary around one page. The router changes the address in a React transition: a change
// of the page replaces the boundary, so the old page leaves and the new one comes in by the styles of
// `RouteChangeTransition`; a change of the address inside the page (a user chosen on the analytics page) keeps it, and
// nothing animates. Nothing else inside animates either: the search's own transitions are not React transitions.
export const PageTransition: FC<PageTransitionProps> = ({ page, children }) => {
    return (
        <ViewTransition key={page} default="none" enter={ROUTE_CHANGE_TRANSITION} exit={ROUTE_CHANGE_TRANSITION}>
            {children}
        </ViewTransition>
    );
};
