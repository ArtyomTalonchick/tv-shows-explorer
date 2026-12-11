import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { TimelineDay } from "./TimelineDay/TimelineDay";
import { usePresenter } from "./_logic/usePresenter";

// .timeline of design/library: the history of the chosen user, newest first — the days, their sessions, their events.
export const HistoryTimeline: FC = () => {
    const days = usePresenter();

    return (
        <Box display="grid" gap="8">
            {days.map((day) => (
                <TimelineDay key={day.key} title={day.title} sessions={day.sessions} />
            ))}
        </Box>
    );
};
