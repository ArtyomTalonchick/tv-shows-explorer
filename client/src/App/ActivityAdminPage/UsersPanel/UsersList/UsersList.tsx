import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { UserGroup } from "./UserGroup/UserGroup";
import { UserRow } from "./UserRow/UserRow";
import { usePresenter } from "./_logic/usePresenter";

// The users with activity: the guests apart, then the users, each newest activity first.
export const UsersList: FC = () => {
    const { guests, users } = usePresenter();

    return (
        <Box>
            {guests && (
                <UserGroup label="Not signed in">
                    {guests.map((guest) => (
                        <UserRow key={guest.id} {...guest} />
                    ))}
                </UserGroup>
            )}
            {users && (
                <UserGroup label="Users · newest activity first">
                    {users.map((user) => (
                        <UserRow key={user.id} {...user} />
                    ))}
                </UserGroup>
            )}
        </Box>
    );
};
