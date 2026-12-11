import type { FC } from "react";
import { Panel } from "~/App/AnalyticsAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/AnalyticsAdminPage/_components/PanelBody/PanelBody";
import { PanelHeader } from "~/App/AnalyticsAdminPage/_components/PanelHeader/PanelHeader";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";
import { UsersCount } from "./UsersCount/UsersCount";
import { UsersFailed } from "./UsersFailed/UsersFailed";
import { UsersList } from "./UsersList/UsersList";
import { UsersLoading } from "./UsersLoading/UsersLoading";
import { usePresenter } from "./_logic/usePresenter";

// What the panel shows, by where the users are.
const CONTENTS = {
    loading: UsersLoading,
    loaded: UsersList,
    failed: UsersFailed,
} satisfies Record<AnalyticsUsersStatus, FC>;

// The users panel of design/v0.5: who has analytics, the anonymous visitors apart.
export const UsersPanel: FC = () => {
    const status = usePresenter();
    const Content = CONTENTS[status];

    return (
        <Panel label="Users">
            <PanelHeader eyebrow="Who" title="Users" meta={<UsersCount />} />
            <PanelBody>
                <Content />
            </PanelBody>
        </Panel>
    );
};
