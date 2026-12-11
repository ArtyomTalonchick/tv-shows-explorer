import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { StateMessage } from "~/ui-kit/StateMessage/StateMessage";
import { Panel } from "~/App/AnalyticsAdminPage/_components/Panel/Panel";
import { PanelBody } from "~/App/AnalyticsAdminPage/_components/PanelBody/PanelBody";

// The history pane of design/v0.5 while no user is chosen: what to do to see a history. A phone shows the list alone.
export const ChooseUser: FC = () => {
    return (
        <Panel label="History" display={{ base: "none", md: "flex" }}>
            <PanelBody>
                <Box flex="1" display="grid" m="3">
                    <StateMessage
                        icon="user"
                        title="Choose a user"
                        text="Their history shows here, newest first: by day, by session, an event per line."
                    />
                </Box>
            </PanelBody>
        </Panel>
    );
};
