import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { UserGroup } from "./UserGroup/UserGroup";
import { UserRow } from "./UserRow/UserRow";
import { usePresenter } from "./_logic/usePresenter";

// The users with analytics: the anonymous visitors apart, then the users, newest activity first.
export const UsersList: FC = () => {
    const { anonymous, users } = usePresenter();

    return (
        <Box>
            {anonymous && (
                <UserGroup label="Not signed in">
                    <UserRow {...anonymous} />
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
