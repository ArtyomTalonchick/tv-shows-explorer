import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/lib/theme/system";
import { SCREEN_SWAP_TRANSITION } from "~/App/SearchPage/constants";

// The page itself in the swap of the start hero and the results screen: the old page fades out upwards, and the
// new one fades in from slightly below. The named search field and logo move on their own (lib/theme).
const pageOut = keyframes({ to: { opacity: 0, transform: "translateY(-1.5rem)" } });
const pageIn = keyframes({ from: { opacity: 0, transform: "translateY(1.5rem)" } });

const pageAnimation = {
    animationDuration: system.token.var("durations.slow"),
    animationTimingFunction: system.token.var("easings.standard"),
} satisfies CSSObject;

const screenSwapStyles = {
    [viewTransitionTypeSelector(SCREEN_SWAP_TRANSITION)]: {
        "&::view-transition-old(root)": {
            ...pageAnimation,
            opacity: 1,
            animationName: pageOut,
        },
        "&::view-transition-new(root)": {
            ...pageAnimation,
            animationName: pageIn,
        },
        // The theme's own reduced-motion rule loses to these: they are more specific, and outside its layer.
        "@media (prefers-reduced-motion: reduce)": {
            "&::view-transition-old(root), &::view-transition-new(root)": {
                animation: "none",
            },
        },
    },
} satisfies CSSObject;

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: screenSwapStyles };
};
