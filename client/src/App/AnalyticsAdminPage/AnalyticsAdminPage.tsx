import type { FC } from "react";
import { AdminMain } from "~/App/_components/AdminMain/AdminMain";
import { ChooseUser } from "./ChooseUser/ChooseUser";

// The analytics page of design/v0.5, `/admin/analytics`: what the users did, as wide as the app.
export const AnalyticsAdminPage: FC = () => {
    return (
        <AdminMain title="Analytics" lead="What the users did, in plain words." width="wide">
            <ChooseUser />
        </AdminMain>
    );
};
