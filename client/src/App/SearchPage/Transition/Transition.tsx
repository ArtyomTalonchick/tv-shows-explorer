import { Global, keyframes } from "@emotion/react";
import type { CSSObject } from "@emotion/react";
import type { FC } from "react";
import { system } from "~/lib/theme/system";

// The page itself in the swap of the start hero and the results screen: the old page fades out upwards, and the
// new one fades in from slightly below. The named search field and logo move on their own (lib/theme).
const pageOut = keyframes({ to: { opacity: 0, transform: "translateY(-1.5rem)" } });
const pageIn = keyframes({ from: { opacity: 0, transform: "translateY(1.5rem)" } });

const pageAnimation = {
    animationDuration: system.token.var("durations.slow"),
    animationTimingFunction: system.token.var("easings.standard"),
} satisfies CSSObject;

const SCREEN_SWAP_STYLES = {
    "::view-transition-old(root)": {
        ...pageAnimation,
        opacity: 1,
        animationName: pageOut,
    },
    "::view-transition-new(root)": {
        ...pageAnimation,
        animationName: pageIn,
    },
    // The theme's own reduced-motion rule loses to these: they are more specific, and outside its layer.
    "@media (prefers-reduced-motion: reduce)": {
        "::view-transition-old(root), ::view-transition-new(root)": {
            animation: "none",
        },
    },
} satisfies CSSObject;

// Global, as the view transition pseudo-elements hang on <html>; mounted while the search page is open.
export const Transition: FC = () => {
    return <Global styles={SCREEN_SWAP_STYLES} />;
};
