import { Box } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

type PanelBodyProps = {
    children: ReactNode;
};

// .panel__body of design/library: what the panel holds, below its header.
export const PanelBody: FC<PanelBodyProps> = ({ children }) => {
    return (
        <Box flex="1" display="flex" flexDirection="column" p={{ base: "2", md: "3" }}>
            {children}
        </Box>
    );
};
