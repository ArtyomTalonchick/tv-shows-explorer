import type { User } from "@tv-shows-explorer/shared";

// A stored user as the API shows it: only its id and email, never the hash of the password or other fields it keeps.
export const toUser = ({ id, email }: User): User => {
    return { id, email };
};
