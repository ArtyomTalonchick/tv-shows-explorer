import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { AdminMain } from "~/App/_components/AdminMain/AdminMain";
import { HistoryPane } from "./HistoryPane/HistoryPane";
import { UsersPanel } from "./UsersPanel/UsersPanel";
import { usePresenter } from "./_logic/usePresenter";

// The analytics page of design/v0.5, `/admin/analytics`: what the users did, as wide as the app. The users on the
// left, the history of the chosen one on the right; a phone shows one pane, the list until a user is chosen.
export const ActivityAdminPage: FC = () => {
    usePresenter();

    return (
        <AdminMain title="Analytics" lead="What the users did, in plain words." width="wide">
            <Box
                flex="1"
                display="grid"
                gridTemplateColumns={{ base: "minmax(0, 1fr)", md: "{sizes.userList} minmax(0, 1fr)" }}
                gap="6"
            >
                <UsersPanel />
                <HistoryPane />
            </Box>
        </AdminMain>
    );
};
