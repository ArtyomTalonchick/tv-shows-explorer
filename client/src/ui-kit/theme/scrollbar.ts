import type { SystemStyleObject } from "@chakra-ui/react";

// The scrollbar of design/library: a slim pill on no track, the same for the page and every inner scroller. The page
// keeps its space (the gutter), so the header and the content do not move when the scrollbar appears. The pill is a
// thumb inset by a transparent border. Chrome ignores ::-webkit-scrollbar on an element with scrollbar-width or
// scrollbar-color, so those two are set only where ::-webkit-scrollbar is unknown (Firefox).
export const scrollbarCss: Record<string, SystemStyleObject> = {
    html: {
        scrollbarGutter: "stable",
        "@supports not selector(::-webkit-scrollbar)": {
            scrollbarWidth: "thin",
            scrollbarColor: "{colors.fg.subtle} transparent",
        },
    },
    "::-webkit-scrollbar": {
        width: "{spacing.3}",
        height: "{spacing.3}",
        background: "transparent",
    },
    "::-webkit-scrollbar-thumb": {
        background: "fg.subtle",
        backgroundClip: "padding-box",
        border: "{spacing.1} solid transparent",
        borderRadius: "full",
    },
    "::-webkit-scrollbar-thumb:hover": {
        backgroundColor: "fg.muted",
    },
    "::-webkit-scrollbar-thumb:active": {
        backgroundColor: "fg",
    },
    "::-webkit-scrollbar-corner": {
        background: "transparent",
    },
};
