import { activityConfig, type ActivityConfig } from "./activityConfig";

// What the app handed the activity module. A read before the app configures it is a mistake of the start, and throws.
export const getActivityConfig = (): ActivityConfig => {
    const config = activityConfig.current;
    if (config === null) {
        throw new Error("the activity module is not configured: call configureActivity on start");
    }
    return config;
};
