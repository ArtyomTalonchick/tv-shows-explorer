import { Box, chakra, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";

// The widths of the texts of the lines, as different as the events they stand for.
const LINE_WIDTHS = ["70%", "55%", "80%", "45%"];

// A .session of design/library while the history loads: its head, and a line per event of a time and a text.
export const SessionSkeleton: FC = () => {
    return (
        <Box as="section" borderWidth="1px" borderColor="border" rounded="md" bg="bg" aria-hidden="true">
            <Box px={{ base: "3", md: "4" }} py="3" borderBottomWidth="1px" borderColor="border">
                <Skeleton shape="lineShort" mt="0" w="40%" />
            </Box>
            <chakra.ul display="grid" px={{ base: "3", md: "4" }} py={{ base: "1", md: "2" }} listStyleType="none">
                {LINE_WIDTHS.map((width) => (
                    <chakra.li
                        key={width}
                        display="grid"
                        gridTemplateColumns="{spacing.12} {spacing.2} minmax(0, 1fr)"
                        columnGap={{ base: "2", md: "3" }}
                        py="2"
                    >
                        <Skeleton shape="lineShort" mt="0" w="full" />
                        <span />
                        <Skeleton shape="lineShort" mt="0" w={width} />
                    </chakra.li>
                ))}
            </chakra.ul>
        </Box>
    );
};
