import type { ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";
import { formatFields } from "./formatFields";

// A change of the context: the page and the flags it holds, each with its new value.
export const describeContextChanged = ({ path, flags }: ActivityPayload<"contextChanged">): EventDescription => {
    return { text: "Context changed", term: null, detail: formatFields({ path, ...flags }) };
};
