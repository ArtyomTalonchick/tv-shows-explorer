import type { ActivityEvent, ActivityEventName } from "@tv-shows-explorer/shared";
import { trackEvent as trackAnyEvent } from "../core/trackEvent/trackEvent";

// The payload of an event of the registry, by its name.
type ActivityPayload<Name extends ActivityEventName> = Extract<ActivityEvent, { name: Name }>["payload"];

// Tracks an event of the registry: `trackEvent("clicked", { target: "searchField" })`. It is the core typed
// by the registry, so a name or a payload the server would refuse is a type error.
export const trackEvent: <Name extends ActivityEventName>(name: Name, payload: ActivityPayload<Name>) => void =
    trackAnyEvent;
