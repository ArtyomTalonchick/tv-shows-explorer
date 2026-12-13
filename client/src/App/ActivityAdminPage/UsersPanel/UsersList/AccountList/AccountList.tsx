import type { FC } from "react";
import { UserGroup } from "../_components/UserGroup/UserGroup";
import { UserRow } from "../_components/UserRow/UserRow";
import { usePresenter } from "./_logic/usePresenter";

// The users with an account and activity, a row each; nothing when there is none.
export const AccountList: FC = () => {
    const users = usePresenter();

    if (users === null) {
        return null;
    }
    return (
        <UserGroup label="Users · newest activity first">
            {users.map((user) => (
                <UserRow key={user.id} {...user} />
            ))}
        </UserGroup>
    );
};
