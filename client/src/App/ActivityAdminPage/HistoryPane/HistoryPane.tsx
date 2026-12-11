import type { FC } from "react";
import { ChooseUser } from "./ChooseUser/ChooseUser";
import { UserHistory } from "./UserHistory/UserHistory";
import { usePresenter, type HistoryContent } from "./_logic/usePresenter";

// What the pane shows, by whether a user is chosen.
const CONTENTS = {
    choose: ChooseUser,
    history: UserHistory,
} satisfies Record<HistoryContent, FC>;

// The right pane of the analytics page: the history of the chosen user, or what to do to see one.
export const HistoryPane: FC = () => {
    const content = usePresenter();
    const Content = CONTENTS[content];

    return <Content />;
};
