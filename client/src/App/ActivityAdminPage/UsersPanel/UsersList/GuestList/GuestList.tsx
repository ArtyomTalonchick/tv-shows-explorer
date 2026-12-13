import type { FC } from "react";
import { UserGroup } from "../_components/UserGroup/UserGroup";
import { UserRow } from "../_components/UserRow/UserRow";
import { usePresenter } from "./_logic/usePresenter";

// The guests with activity, a row each; nothing when there is none.
export const GuestList: FC = () => {
    const guests = usePresenter();

    if (guests === null) {
        return null;
    }
    return (
        <UserGroup label="Not signed in">
            {guests.map((guest) => (
                <UserRow key={guest.id} {...guest} />
            ))}
        </UserGroup>
    );
};
