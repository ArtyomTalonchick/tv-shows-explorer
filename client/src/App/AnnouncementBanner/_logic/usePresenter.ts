import { useFeatureFlag } from "~/lib/featureFlags";

// The text of the `announcement` flag, followed with no reload; none while it is not set, and so no banner.
export const usePresenter = (): string | null => {
    return useFeatureFlag("announcement");
};
