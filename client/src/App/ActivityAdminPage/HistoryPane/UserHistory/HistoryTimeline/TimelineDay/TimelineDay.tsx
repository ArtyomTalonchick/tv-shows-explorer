import { Box, Heading } from "@chakra-ui/react";
import type { FC } from "react";
import type { HistoryDay } from "~/App/ActivityAdminPage/HistoryPane/UserHistory/HistoryTimeline/types";
import { SessionCard } from "./SessionCard/SessionCard";

type TimelineDayProps = Pick<HistoryDay, "title" | "sessions">;

// .timeline__day of design/library: the title of a day, with a rule to the edge, and the sessions that started on it.
export const TimelineDay: FC<TimelineDayProps> = ({ title, sessions }) => {
    return (
        <Box as="section" display="grid" gap="3">
            <Heading
                as="h3"
                display="flex"
                alignItems="center"
                gap="3"
                color="fg.muted"
                fontSize="xs"
                fontWeight="semibold"
                letterSpacing="eyebrow"
                textTransform="uppercase"
                _after={{ content: '""', flex: "1", h: "1px", bg: "border" }}
            >
                {title}
            </Heading>
            {sessions.map((session) => (
                <SessionCard
                    key={session.key}
                    time={session.time}
                    device={session.device}
                    place={session.place}
                    lines={session.lines}
                />
            ))}
        </Box>
    );
};
