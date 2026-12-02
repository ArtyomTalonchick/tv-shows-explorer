import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { system } from "~/ui-kit/theme/system";
import { AUTH_CARD_CONTENT_NAME, AUTH_CARD_NAME } from "~/App/constants";

// The frame changes its height, and the new content starts to fade in once the frame has nearly reached it, so the
// content does not stick out of it. The old content goes at once, so the two texts never lie on top of each other.
const contentIn = keyframes({ from: { opacity: 0 } });

const authCardStyles = {
    // The frame and its content lie above the page's picture, which is raised above the backdrop
    // (`RouteChangeTransition`).
    [`::view-transition-group(${AUTH_CARD_NAME}), ::view-transition-group(${AUTH_CARD_CONTENT_NAME})`]: {
        zIndex: 2,
    },
    [`::view-transition-group(${AUTH_CARD_NAME})`]: {
        animationDuration: system.token.var("durations.normal"),
    },
    // The frame's new picture stretches with its group, from the old height to the new one.
    [`::view-transition-new(${AUTH_CARD_NAME})`]: {
        height: "100%",
    },
    // The content fades in its new place, it does not move with the frame.
    [`::view-transition-group(${AUTH_CARD_CONTENT_NAME})`]: {
        animation: "none",
    },
    [`::view-transition-new(${AUTH_CARD_CONTENT_NAME})`]: {
        animationName: contentIn,
        animationDuration: system.token.var("durations.normal"),
        animationDelay: `calc(${system.token.var("durations.fast")} / 3)`,
        animationTimingFunction: system.token.var("easings.standard"),
        animationFillMode: "backwards",
    },
    // The theme's own reduced-motion rule loses to these: they are outside its layer. So they are turned off here,
    // by the same selectors.
    "@media (prefers-reduced-motion: reduce)": {
        [`::view-transition-group(${AUTH_CARD_NAME}), ::view-transition-new(${AUTH_CARD_CONTENT_NAME})`]: {
            animation: "none",
        },
    },
} satisfies CSSObject;

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: authCardStyles };
};
