import type { ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";
import { formatFields } from "./formatFields";
import { formatTerm } from "./formatTerm";

// A click: the control, in words, and what its marks tell.
export const describeClicked = ({ target, data }: ActivityPayload<"clicked">): EventDescription => {
    return { text: "Clicked", term: formatTerm(target), detail: formatFields({ ...data }) };
};
