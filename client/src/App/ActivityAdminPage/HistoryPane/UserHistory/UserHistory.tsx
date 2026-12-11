import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { Navigate } from "react-router";
import { Panel } from "~/App/ActivityAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/ActivityAdminPage/_components/PanelBody/PanelBody";
import { PanelHeader } from "~/App/ActivityAdminPage/_components/PanelHeader/PanelHeader";
import { AllUsersLink } from "./AllUsersLink/AllUsersLink";
import { HistoryLoading } from "./HistoryLoading/HistoryLoading";
import { HistoryMeta } from "./HistoryMeta/HistoryMeta";
import { HistoryTitle } from "./HistoryTitle/HistoryTitle";
import { usePresenter } from "./_logic/usePresenter";

// The history pane of design/v0.5 of the chosen user, `/admin/analytics/:id`: who, how many events, and what they did.
export const UserHistory: FC = () => {
    const { loading, unknown, listTo } = usePresenter();

    if (unknown) {
        return <Navigate to={listTo} replace />;
    }
    return (
        <Box display="flex" flexDirection="column" gap="4" minW="0">
            <AllUsersLink />
            <Panel label="History" flex="1">
                <PanelHeader eyebrow="History · newest first" title={<HistoryTitle />} meta={<HistoryMeta />} />
                <PanelBody>{loading && <HistoryLoading />}</PanelBody>
            </Panel>
        </Box>
    );
};
