import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";

// The flags admin opened by a link with no admin token, or a wrong one: no flags, only what to do.
export const FlagsDenied: FC = () => {
    return (
        <Box flex="1" display="grid">
            <StateMessage
                tone="error"
                icon="lock"
                title="Open this page by the admin link"
                text="This link has no admin token, or its token is wrong. Ask for the link again."
            />
        </Box>
    );
};
