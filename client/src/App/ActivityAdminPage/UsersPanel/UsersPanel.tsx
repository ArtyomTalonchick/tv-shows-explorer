import type { BoxProps } from "@chakra-ui/react";
import type { FC } from "react";
import { Panel } from "~/App/ActivityAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/ActivityAdminPage/_components/PanelBody/PanelBody";
import { PanelHeader } from "~/App/ActivityAdminPage/_components/PanelHeader/PanelHeader";
import { UsersCount } from "./UsersCount/UsersCount";
import { UsersEmpty } from "./UsersEmpty/UsersEmpty";
import { UsersFailed } from "./UsersFailed/UsersFailed";
import { UsersList } from "./UsersList/UsersList";
import { UsersLoading } from "./UsersLoading/UsersLoading";
import { usePresenter, type UsersChoice, type UsersContent } from "./_logic/usePresenter";

// What the panel shows, by where the users are.
const CONTENTS = {
    loading: UsersLoading,
    list: UsersList,
    empty: UsersEmpty,
    failed: UsersFailed,
} satisfies Record<UsersContent, FC>;

// A phone shows one pane: the list until a user is chosen, then the history alone.
const CHOICE_STYLES = {
    none: {},
    chosen: { display: { base: "none", md: "flex" } },
} satisfies Record<UsersChoice, BoxProps>;

// The users panel of design/v0.5: who has activity, the anonymous visitors apart.
export const UsersPanel: FC = () => {
    const { content, choice } = usePresenter();
    const Content = CONTENTS[content];

    return (
        <Panel label="Users" {...CHOICE_STYLES[choice]}>
            <PanelHeader eyebrow="Who" title="Users" meta={<UsersCount />} />
            <PanelBody>
                <Content />
            </PanelBody>
        </Panel>
    );
};
