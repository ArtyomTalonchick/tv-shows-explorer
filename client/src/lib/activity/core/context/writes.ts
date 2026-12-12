import { activityContextState, type ActivityContext } from "./activityContextState";

// Sets the context of this moment.
export const setCurrentContext = (context: ActivityContext): void => {
    activityContextState.current = context;
};

// Sets the context the queue last got; `null` when it got none since the load of the tab.
export const setSentContext = (context: ActivityContext | null): void => {
    activityContextState.sent = context;
};
