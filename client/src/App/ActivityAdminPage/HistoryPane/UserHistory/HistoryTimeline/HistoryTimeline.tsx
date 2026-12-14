import { Box, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import { EarlierEvents } from "./EarlierEvents/EarlierEvents";
import { TimelineDay } from "./TimelineDay/TimelineDay";
import { usePresenter, type TimelineLook } from "./_logic/usePresenter";

// A dimmed history takes no presses, and says it is being replaced.
const LOOK_STYLES = {
    shown: { opacity: 1 },
    dimmed: { opacity: 0.5, pointerEvents: "none", "aria-busy": true },
} satisfies Record<TimelineLook, HTMLChakraProps<"div">>;

// .timeline of design/library: the history of the chosen user, newest first — the days, their sessions, their events —
// and at its end the earlier events, loaded as it is scrolled to. While the history of another user is read, it stays
// dimmed.
export const HistoryTimeline: FC = () => {
    const { days, look } = usePresenter();

    return (
        <Box display="grid" gap="8" transition="opacity {durations.fast} {easings.standard}" {...LOOK_STYLES[look]}>
            {days.map((day) => (
                <TimelineDay key={day.key} title={day.title} sessions={day.sessions} />
            ))}
            <EarlierEvents />
        </Box>
    );
};
