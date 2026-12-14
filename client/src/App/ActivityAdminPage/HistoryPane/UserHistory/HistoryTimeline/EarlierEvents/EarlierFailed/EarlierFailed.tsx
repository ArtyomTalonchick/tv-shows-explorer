import { Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { EarlierNote } from "../_components/EarlierNote/EarlierNote";

// The earlier events that could not be read: what is shown stays, and the line says what to do.
export const EarlierFailed: FC = () => {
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
        />
    );
};
