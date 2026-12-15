import type { ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";

// The user came back to the tab: how long it was hidden, in whole minutes.
export const describeCameBack = ({ away }: ActivityPayload<"cameBack">): EventDescription => {
    return { text: `Came back after ${Math.floor(away / 60_000)} min`, term: null, detail: null };
};
