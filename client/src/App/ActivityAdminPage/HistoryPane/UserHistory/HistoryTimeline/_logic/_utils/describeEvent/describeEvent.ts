import type { ActivityEventName, ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";
import { describeCameBack } from "./describeCameBack";
import { describeClicked } from "./describeClicked";
import { describeContextChanged } from "./describeContextChanged";
import { describeErrorShown } from "./describeErrorShown";
import { describeSessionStarted } from "./describeSessionStarted";
import { describeShowsShown } from "./describeShowsShown";

// A line for every event of the registry, each in a file of its own: a new event without one is a type error.
const EVENT_TEXTS: { [N in ActivityEventName]: (payload: ActivityPayload<N>) => EventDescription } = {
    sessionStarted: describeSessionStarted,
    contextChanged: describeContextChanged,
    clicked: describeClicked,
    showsShown: describeShowsShown,
    cameBack: describeCameBack,
    errorShown: describeErrorShown,
};

type DescribeEventParams<N extends ActivityEventName> = {
    name: N;
    payload: ActivityPayload<N>;
};

// The event as a line of the history: what happened, the name it is about and the fields of its payload.
export const describeEvent = <N extends ActivityEventName>({
    name,
    payload,
}: DescribeEventParams<N>): EventDescription => {
    return EVENT_TEXTS[name](payload);
};
