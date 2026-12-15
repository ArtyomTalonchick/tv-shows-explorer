import type { ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";
import { formatFields } from "./formatFields";
import { formatTerm } from "./formatTerm";

// An error shown: the error, in words, and its reason when the event tells it.
export const describeErrorShown = ({ error, reason }: ActivityPayload<"errorShown">): EventDescription => {
    return { text: "Error shown:", term: formatTerm(error), detail: formatFields({ reason }) };
};
