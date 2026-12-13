import { Box, Button } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";
import { usePresenter } from "./_logic/usePresenter";

// Error: the request failed; Retry sends the current query again.
export const ResultsError: FC = () => {
    const { onRetry, retryTrackingProps } = usePresenter();

    return (
        <Box flex="1" display="grid" mt="4">
            <StateMessage
                tone="error"
                icon="alert"
                title="Could not load shows"
                text="TVmaze did not answer. Check your connection and try again."
                action={
                    <Button onClick={onRetry} {...retryTrackingProps}>
                        <Icon name="retry" />
                        Retry
                    </Button>
                }
            />
        </Box>
    );
};
