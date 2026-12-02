import { healthResponseSchema, type HealthResponse } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `GET /api/health`: whether the server is up. Rejects as `requestApi` does.
export const getHealth = async ({ signal }: ApiOptions): Promise<HealthResponse> => {
    return await requestApi("/health", healthResponseSchema, { signal });
};
