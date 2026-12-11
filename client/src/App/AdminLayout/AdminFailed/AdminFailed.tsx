import { Button } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";
import { StateMain } from "../_components/StateMain/StateMain";
import { usePresenter } from "./_logic/usePresenter";

// The admin area whose token could not be checked: the server did not answer. Retry checks it again.
export const AdminFailed: FC = () => {
    const { onRetry } = usePresenter();

    return (
        <StateMain>
            <StateMessage
                tone="error"
                icon="alert"
                title="Couldn’t check the link"
                text="The server did not answer. Check your connection and try again."
                action={
                    <Button onClick={onRetry}>
                        <Icon name="retry" />
                        Retry
                    </Button>
                }
            />
        </StateMain>
    );
};
