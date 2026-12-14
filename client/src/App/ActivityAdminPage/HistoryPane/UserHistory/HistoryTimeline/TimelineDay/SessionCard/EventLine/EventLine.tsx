import { Box, chakra, Text } from "@chakra-ui/react";
import type { FC } from "react";
import type { HistoryLine } from "~/App/ActivityAdminPage/HistoryPane/UserHistory/HistoryTimeline/types";

type EventLineProps = Omit<HistoryLine, "key">;

// .event of design/library: one event of the user, with its time and a dot on the line of its text: what happened,
// the name it is about in italics, and the fields of its payload muted.
export const EventLine: FC<EventLineProps> = ({ time, text, term, detail }) => {
    return (
        <chakra.li
            display="grid"
            gridTemplateColumns="{spacing.12} {spacing.2} minmax(0, 1fr)"
            alignItems="start"
            columnGap={{ base: "2", md: "3" }}
            py="2"
            fontSize="sm"
        >
            <Text as="span" color="fg.subtle" fontVariantNumeric="tabular-nums">
                {time}
            </Text>
            <Box
                boxSize="2"
                mt="calc(({lineHeights.normal} * 1em - {spacing.2}) / 2)"
                rounded="full"
                bg="fg.subtle"
                aria-hidden="true"
            />
            <Text as="span" color="fg" overflowWrap="anywhere">
                {text}
                {term && <chakra.em> {term}</chakra.em>}
                {detail && (
                    <Text as="span" color="fg.muted">
                        {" · "}
                        {detail}
                    </Text>
                )}
            </Text>
        </chakra.li>
    );
};
