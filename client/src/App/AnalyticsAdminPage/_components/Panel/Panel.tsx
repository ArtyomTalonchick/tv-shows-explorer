import { Box, type BoxProps } from "@chakra-ui/react";
import type { FC } from "react";

type PanelProps = BoxProps & {
    // What the panel holds, for a screen reader: the panel is a section named by it.
    label: string;
};

// .panel of design/library: a raised box of the page that holds a list — PanelHeader, then PanelBody.
export const Panel: FC<PanelProps> = ({ label, children, ...boxProps }) => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            minW="0"
            borderWidth="1px"
            borderColor="border"
            rounded="lg"
            bg="bg.subtle"
            {...boxProps}
            as="section"
            aria-label={label}
        >
            {children}
        </Box>
    );
};
