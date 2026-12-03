import { fetchJson, type JsonRequestInit } from "@tv-shows-explorer/shared";
import type { z } from "zod";
import type { ApiOptions } from "./ApiOptions";
import { withToken } from "./withToken";

// Where the app's server answers: `/api` on the app's own domain. In production Firebase Hosting hands `/api/**` to
// the Cloud Function (`firebase.json`); in development Vite's proxy hands it to the local server.
const API_URL = "/api";

// The options of a request, as `fetchJson` takes them, and the access token of the user who sends it.
type RequestApiInit = JsonRequestInit & Pick<ApiOptions, "accessToken">;

// Sends a request to the app's server at `path` (`/health`), as the user of `accessToken` when there is one
// (`withToken`), and answers its JSON as `schema` reads it. Rejects as `fetchJson` does.
export const requestApi = async <S extends z.ZodType>(
    path: string,
    schema: S,
    { accessToken = null, ...init }: RequestApiInit = {},
): Promise<z.output<S>> => {
    return await fetchJson(`${API_URL}${path}`, schema, withToken(init, accessToken));
};
