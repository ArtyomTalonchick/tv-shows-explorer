import { Button, Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { EarlierNote } from "../_components/EarlierNote/EarlierNote";
import { usePresenter } from "./_logic/usePresenter";

// The earlier events that could not be read: what is shown stays, the line says what to do, and Retry reads them again.
export const EarlierFailed: FC = () => {
    const { onRetry } = usePresenter();

    return (
        <EarlierNote
            role="alert"
            note={
                <>
                    <Icon name="alert" boxSize="4" color="accent.fg" />
                    <Text as="span" color="fg.muted">
                        Couldn’t load earlier events. Check your connection and try again.
                    </Text>
                </>
            }
        >
            <Button size="sm" onClick={onRetry}>
                <Icon name="retry" />
                Retry
            </Button>
        </EarlierNote>
    );
};
