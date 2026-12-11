import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";

// No one has left an event yet: what will show here.
export const UsersEmpty: FC = () => {
    return (
        <Box flex="1" display="grid" m="3">
            <StateMessage icon="activity" title="No events yet" text="The first visit to the app shows up here." />
        </Box>
    );
};
