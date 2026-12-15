import { featureFlagsSchema, type FeatureFlags } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `GET /api/flags`: the values of every feature flag. Sent with no session: the flags are public. Rejects as
// `requestApi` does.
export const getFlags = async ({ signal }: ApiOptions = {}): Promise<FeatureFlags> => {
    return await requestApi("/flags", featureFlagsSchema, { signal });
};
