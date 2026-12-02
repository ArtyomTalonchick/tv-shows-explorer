import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/ui-kit/theme/system";
import { SCREEN_SWAP_TRANSITION } from "~/App/SearchPage/constants";

// The page itself in the swap of the start hero and the results screen: the old page fades out upwards, and the
// new one fades in from slightly below. The named search field and logo move on their own (ui-kit/theme).
// The keyframes are named here, not built by Emotion's `keyframes`: a `<Global>` skips all its keyframes when the
// last one is on the page already, and the same `pageIn` is, by `RouteChangeTransition` after a sign-in page.
const PAGE_OUT = "screen-swap-page-out";
const PAGE_IN = "screen-swap-page-in";

const pageAnimation = {
    animationDuration: system.token.var("durations.slow"),
    animationTimingFunction: system.token.var("easings.standard"),
} satisfies CSSObject;

const screenSwapStyles = {
    [`@keyframes ${PAGE_OUT}`]: {
        to: { opacity: 0, transform: "translateY(-1.5rem)" },
    },
    [`@keyframes ${PAGE_IN}`]: {
        from: { opacity: 0, transform: "translateY(1.5rem)" },
    },
    [viewTransitionTypeSelector(SCREEN_SWAP_TRANSITION)]: {
        "&::view-transition-old(root)": {
            ...pageAnimation,
            opacity: 1,
            animationName: PAGE_OUT,
        },
        "&::view-transition-new(root)": {
            ...pageAnimation,
            animationName: PAGE_IN,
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
