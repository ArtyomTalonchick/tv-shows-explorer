import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";

// The history pane of design/v0.5 while no user is chosen: what to do to see a history.
export const ChooseUser: FC = () => {
    return (
        <Box
            as="section"
            aria-label="History"
            display="flex"
            flexDirection="column"
            flex="1"
            p={{ base: "2", md: "3" }}
            borderWidth="1px"
            borderColor="border"
            rounded="lg"
            bg="bg.subtle"
        >
            <Box flex="1" display="grid" m="3">
                <StateMessage
                    icon="user"
                    title="Choose a user"
                    text="Their history shows here, newest first: by day, by session, an event per line."
                />
            </Box>
        </Box>
    );
};
