import type { Show } from "@tv-shows-explorer/shared";
import { requestTvmaze } from "../core/requestTvmaze";
import { tvmazeShowSchema } from "./tvmazeShowSchema";
import { toShow } from "./toShow";

// Asks TVmaze for one show by its id. Rejects with an `HttpError` of 404 when TVmaze has no such show, and on any
// other failure as `requestTvmaze` does, an answer that is not a show included.
export const fetchShow = async (id: number, signal: AbortSignal): Promise<Show> => {
    const show = await requestTvmaze(`/shows/${id}`, tvmazeShowSchema, signal);
    return toShow(show);
};
