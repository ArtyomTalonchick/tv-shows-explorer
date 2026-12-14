import { Box, chakra, Text } from "@chakra-ui/react";
import type { FC } from "react";
import type {
    HistoryDevice,
    HistorySession,
} from "~/App/ActivityAdminPage/HistoryPane/UserHistory/HistoryTimeline/types";
import { Icon, type IconName } from "~/ui-kit/Icon/Icon";
import { EventLine } from "./EventLine/EventLine";

type SessionCardProps = Omit<HistorySession, "key">;

// The icon of the device a session ran on.
const DEVICE_ICONS = {
    desktop: "monitor",
    phone: "smartphone",
} satisfies Record<HistoryDevice, IconName>;

// .session of design/library: when a session ran, on what and where, and its events, newest first.
export const SessionCard: FC<SessionCardProps> = ({ time, device, place, lines }) => {
    return (
        <Box as="section" borderWidth="1px" borderColor="border" rounded="md" bg="bg">
            <Box
                as="header"
                display="flex"
                alignItems="center"
                flexWrap="wrap"
                columnGap="3"
                rowGap="1"
                px={{ base: "3", md: "4" }}
                py="3"
                borderBottomWidth="1px"
                borderColor="border"
                color="fg.muted"
                fontSize="sm"
            >
                <Text as="span" color="fg" fontWeight="bold" fontVariantNumeric="tabular-nums">
                    {time}
                </Text>
                {device && <Icon name={DEVICE_ICONS[device]} boxSize="4" />}
                {place}
            </Box>
            <chakra.ul display="grid" px={{ base: "3", md: "4" }} py={{ base: "1", md: "2" }} listStyleType="none">
                {lines.map((line) => (
                    <EventLine key={line.key} time={line.time} text={line.text} term={line.term} detail={line.detail} />
                ))}
            </chakra.ul>
        </Box>
    );
};
