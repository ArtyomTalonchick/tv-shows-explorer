import { HttpError } from "@tv-shows-explorer/shared";
import { getFlagsToken } from "~/lib/api";

// Whether the server takes `token` as the flags token: `false` when it refuses it. Rejects when the request fails.
export const checkFlagsToken = async (token: string): Promise<boolean> => {
    try {
        await getFlagsToken({ token });
        return true;
    } catch (error) {
        if (error instanceof HttpError && error.status === 403) {
            return false;
        }
        throw error;
    }
};
