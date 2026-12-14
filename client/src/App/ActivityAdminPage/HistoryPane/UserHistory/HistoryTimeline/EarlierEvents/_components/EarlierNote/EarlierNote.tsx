import { Box, Text, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type EarlierNoteProps = HTMLChakraProps<"div"> & {
    // The line of the note: its icon or spinner, and its text.
    note: ReactNode;
};

// .timeline__more and .timeline__note of design/library: a line at the end of the history, centred, and what to do
// below it when there is something.
export const EarlierNote: FC<EarlierNoteProps> = ({ note, children, ...rest }) => {
    return (
        <Box display="grid" justifyItems="center" gap="3" pt="2" pb="4" textAlign="center" {...rest}>
            <Text display="flex" alignItems="center" justifyContent="center" gap="2" color="fg.subtle" fontSize="sm">
                {note}
            </Text>
            {children}
        </Box>
    );
};
