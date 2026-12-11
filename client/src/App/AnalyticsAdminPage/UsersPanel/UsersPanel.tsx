import type { FC } from "react";
import { Panel } from "~/App/AnalyticsAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/AnalyticsAdminPage/_components/PanelBody/PanelBody";
import { PanelHeader } from "~/App/AnalyticsAdminPage/_components/PanelHeader/PanelHeader";
import { UsersCount } from "./UsersCount/UsersCount";
import { UsersLoading } from "./UsersLoading/UsersLoading";

// The users panel of design/v0.5: who has analytics, the anonymous visitors apart.
export const UsersPanel: FC = () => {
    return (
        <Panel label="Users">
            <PanelHeader eyebrow="Who" title="Users" meta={<UsersCount />} />
            <PanelBody>
                <UsersLoading />
            </PanelBody>
        </Panel>
    );
};
