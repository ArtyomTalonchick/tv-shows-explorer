import { Box, Button } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";
import { usePresenter } from "./_logic/usePresenter";

// The history that could not be read: what to do, and Retry, which reads it again.
export const HistoryFailed: FC = () => {
    const { onRetry } = usePresenter();

    return (
        <Box flex="1" display="grid" m="3">
            <StateMessage
                tone="error"
                icon="alert"
                title="Couldn’t load the history"
                text="Check your connection and try again."
                action={
                    <Button size="sm" onClick={onRetry}>
                        <Icon name="retry" />
                        Retry
                    </Button>
                }
            />
        </Box>
    );
};
