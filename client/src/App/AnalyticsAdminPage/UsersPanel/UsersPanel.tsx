import type { FC } from "react";
import { Panel } from "~/App/AnalyticsAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/AnalyticsAdminPage/_components/PanelBody/PanelBody";
import { PanelHeader } from "~/App/AnalyticsAdminPage/_components/PanelHeader/PanelHeader";
import { UsersCount } from "./UsersCount/UsersCount";
import { UsersEmpty } from "./UsersEmpty/UsersEmpty";
import { UsersFailed } from "./UsersFailed/UsersFailed";
import { UsersList } from "./UsersList/UsersList";
import { UsersLoading } from "./UsersLoading/UsersLoading";
import { usePresenter, type UsersContent } from "./_logic/usePresenter";

// What the panel shows, by where the users are.
const CONTENTS = {
    loading: UsersLoading,
    list: UsersList,
    empty: UsersEmpty,
    failed: UsersFailed,
} satisfies Record<UsersContent, FC>;

// The users panel of design/v0.5: who has analytics, the anonymous visitors apart.
export const UsersPanel: FC = () => {
    const content = usePresenter();
    const Content = CONTENTS[content];

    return (
        <Panel label="Users">
            <PanelHeader eyebrow="Who" title="Users" meta={<UsersCount />} />
            <PanelBody>
                <Content />
            </PanelBody>
        </Panel>
    );
};
