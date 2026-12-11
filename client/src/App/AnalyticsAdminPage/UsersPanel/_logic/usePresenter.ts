import { useUsersStatus } from "~/stores/analyticsAdminStore";
import type { AnalyticsUsersStatus } from "~/types/AnalyticsUsersStatus";

export const usePresenter = (): AnalyticsUsersStatus => {
    return useUsersStatus();
};
