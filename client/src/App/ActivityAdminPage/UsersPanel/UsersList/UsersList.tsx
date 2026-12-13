import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { AccountList } from "./AccountList/AccountList";
import { GuestList } from "./GuestList/GuestList";

// The users with activity: the guests apart, then the users, each newest activity first.
export const UsersList: FC = () => {
    return (
        <Box>
            <GuestList />
            <AccountList />
        </Box>
    );
};
