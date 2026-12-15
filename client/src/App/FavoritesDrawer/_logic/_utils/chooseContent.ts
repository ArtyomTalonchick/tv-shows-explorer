// A guest is asked to sign in; a user sees the list, or while nothing is saved how to add a show.
export type FavoritesContent = "guest" | "empty" | "list";

type ChooseContentParams = {
    isSignedIn: boolean;
    // The favorites saved.
    count: number;
    // The shows removed inside the open list: each keeps its row until the list opens again.
    removedCount: number;
};

export const chooseContent = ({ isSignedIn, count, removedCount }: ChooseContentParams): FavoritesContent => {
    if (!isSignedIn) {
        return "guest";
    }
    if (count === 0 && removedCount === 0) {
        return "empty";
    }
    return "list";
};
