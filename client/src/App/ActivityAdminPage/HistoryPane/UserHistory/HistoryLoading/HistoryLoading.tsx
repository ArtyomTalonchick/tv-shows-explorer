import { Box, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { SessionSkeleton } from "./SessionSkeleton/SessionSkeleton";

// The history while it loads, .timeline of design/library with skeletons: the title of a day and two sessions.
export const HistoryLoading: FC = () => {
    return (
        <Box display="grid" gap="3" aria-busy="true">
            <Skeleton shape="lineShort" mt="0" w="25%" aria-hidden="true" />
            <SessionSkeleton />
            <SessionSkeleton />
        </Box>
    );
};
