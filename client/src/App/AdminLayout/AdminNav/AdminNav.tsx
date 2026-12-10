import { Flex } from "@chakra-ui/react";
import type { FC } from "react";
import { AdminNavItem } from "./AdminNavItem/AdminNavItem";
import { usePresenter } from "./_logic/usePresenter";

// .admin-nav of design/v0.5: the pages of the admin area, the current one marked.
export const AdminNav: FC = () => {
    const { flagsTo, analyticsTo } = usePresenter();

    return (
        <Flex as="nav" aria-label="Admin" gap="1">
            <AdminNavItem to={flagsTo} icon="flag">
                Flags
            </AdminNavItem>
            <AdminNavItem to={analyticsTo} icon="activity">
                Analytics
            </AdminNavItem>
        </Flex>
    );
};
