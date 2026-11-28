import type { FC } from "react";
import { ViewTransition } from "react";
import { Outlet } from "react-router";
import { AuthCardTransition } from "./AuthCardTransition/AuthCardTransition";
import { RouteChangeTransition } from "./RouteChangeTransition/RouteChangeTransition";
import { ROUTE_CHANGE_TRANSITION } from "./constants";

// The layout route of the pages: a React view transition boundary around them. The router changes the page in a
// React transition, so React animates the change by the styles of its scenarios. Nothing else inside animates: the
// search's own transitions are not React transitions.
export const RouterTransition: FC = () => {
    return (
        <>
            <ViewTransition default="none" update={ROUTE_CHANGE_TRANSITION}>
                <Outlet />
            </ViewTransition>
            <RouteChangeTransition />
            <AuthCardTransition />
        </>
    );
};
