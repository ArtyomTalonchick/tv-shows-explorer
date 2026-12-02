import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { system } from "~/ui-kit/theme/system";
import { ROUTE_CHANGE_TRANSITION } from "~/App/RouterTransition/constants";

// The old page goes at once, and the new one fades in from slightly below, so the two never lie on top of each
// other. The named logo and backdrop move on their own (ui-kit/theme): between the start and a sign-in page they stay.
const pageIn = keyframes({ from: { opacity: 0, transform: "translateY(1.5rem)" } });

const routeChangeStyles = {
    [`::view-transition-old(.${ROUTE_CHANGE_TRANSITION})`]: {
        animation: "none",
        opacity: 0,
    },
    [`::view-transition-new(.${ROUTE_CHANGE_TRANSITION})`]: {
        animationName: pageIn,
        animationDuration: system.token.var("durations.normal"),
        animationTimingFunction: system.token.var("easings.standard"),
    },
    // The page itself does not move: only its picture changes. It is raised above the named backdrop, which lies
    // inside it and so would be drawn over it, under the cards and the texts of the page.
    [`::view-transition-group(.${ROUTE_CHANGE_TRANSITION})`]: {
        animation: "none",
        zIndex: 1,
    },
    // The logo moves over the page. Not a group of the router's alone, so the scenarios that set it themselves
    // (`SearchBarOnTopTransition`) win by their more specific selector.
    "::view-transition-group(logo)": {
        zIndex: 2,
    },
    // The theme's own reduced-motion rule loses to these: they are outside its layer. So they are turned off here,
    // by the same selectors.
    "@media (prefers-reduced-motion: reduce)": {
        [`::view-transition-new(.${ROUTE_CHANGE_TRANSITION})`]: {
            animation: "none",
        },
    },
} satisfies CSSObject;

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: routeChangeStyles };
};
