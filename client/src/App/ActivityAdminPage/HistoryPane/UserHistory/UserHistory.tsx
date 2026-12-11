import type { FC } from "react";
import { Panel } from "~/App/ActivityAdminPage/_components/Panel/Panel";
import { PanelHeader } from "~/App/ActivityAdminPage/_components/PanelHeader/PanelHeader";
import { HistoryMeta } from "./HistoryMeta/HistoryMeta";
import { HistoryTitle } from "./HistoryTitle/HistoryTitle";

// The history pane of design/v0.5 of the chosen user, `/admin/analytics/:id`: who, and how many events.
export const UserHistory: FC = () => {
    return (
        <Panel label="History">
            <PanelHeader eyebrow="History · newest first" title={<HistoryTitle />} meta={<HistoryMeta />} />
        </Panel>
    );
};
