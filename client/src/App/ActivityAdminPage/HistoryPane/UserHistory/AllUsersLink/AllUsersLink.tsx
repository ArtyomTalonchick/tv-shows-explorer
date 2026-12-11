import { Button } from "@chakra-ui/react";
import type { FC } from "react";
import { Link as RouterLink } from "react-router";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter } from "./_logic/usePresenter";

// .analytics__back of design/v0.5: the way back to the list on a phone, which shows the history alone. A desktop
// shows the list beside it, and no link.
export const AllUsersLink: FC = () => {
    const { to } = usePresenter();

    return (
        <Button asChild variant="ghost" size="sm" display={{ base: "inline-flex", md: "none" }} alignSelf="start">
            <RouterLink to={to}>
                <Icon name="chevron-left" />
                All users
            </RouterLink>
        </Button>
    );
};
