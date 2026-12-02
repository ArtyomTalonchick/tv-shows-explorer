import type { SystemStyleObject } from "@chakra-ui/react";

// View transitions (document.startViewTransition), what every one of them shares: an element with a
// view-transition-name moves to its new place and shows only its new look. How the rest of the page changes is the
// app's scenario, kept where it is used.
export const viewTransitionCss: Record<string, SystemStyleObject> = {
    "::view-transition-group(*)": {
        animationDuration: "slow",
        animationTimingFunction: "standard",
    },
    // A named element: no cross-fade, which would show its old and new text on top of each other.
    "::view-transition-old(*)": {
        animation: "none",
        opacity: 0,
    },
    "::view-transition-new(*)": {
        animation: "none",
    },
    "::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*)": {
        _motionReduce: { animation: "none" },
    },
};
