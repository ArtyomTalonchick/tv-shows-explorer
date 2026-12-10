import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type PutFlagsByNameParams<N extends FeatureFlagName> = ApiOptions & {
    name: N;
    value: FeatureFlags[N];
    token: string;
};

// `PUT /api/flags/:name` with `{ value }`: sets the value of one flag, answered 204 with no body. The token goes in
// `X-Admin-Token`. Rejects as `requestApi` does: a wrong token gets a 403, a value of the wrong kind a 400.
export const putFlagsByName = async <N extends FeatureFlagName>({
    name,
    value,
    token,
    signal,
}: PutFlagsByNameParams<N>): Promise<void> => {
    const body = { value };

    await requestApi(`/flags/${name}`, z.undefined(), {
        method: "PUT",
        body,
        headers: { "X-Admin-Token": token },
        signal,
    });
};
