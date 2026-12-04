import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";

// The flags admin whose token could not be checked: the server did not answer.
export const FlagsFailed: FC = () => {
    return (
        <Box flex="1" display="grid">
            <StateMessage
                tone="error"
                icon="alert"
                title="Couldn’t check the link"
                text="The server did not answer. Check your connection and try again."
            />
        </Box>
    );
};
