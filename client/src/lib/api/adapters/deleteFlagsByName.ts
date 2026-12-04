import type { FeatureFlagName } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type DeleteFlagsByNameParams = ApiOptions & {
    name: FeatureFlagName;
    token: string;
};

// `DELETE /api/flags/:name`: puts one flag back to its default, answered 204 with no body. The token goes in
// `X-Flags-Token`. Rejects as `requestApi` does: a wrong token gets a 403.
export const deleteFlagsByName = async ({ name, token, signal }: DeleteFlagsByNameParams): Promise<void> => {
    await requestApi(`/flags/${name}`, z.undefined(), {
        method: "DELETE",
        headers: { "X-Flags-Token": token },
        signal,
    });
};
