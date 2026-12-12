import { activityContextState, type ActivityContext } from "./activityContextState";

// Sets the context last tracked.
export const setSentContext = (context: ActivityContext): void => {
    activityContextState.sent = context;
};
