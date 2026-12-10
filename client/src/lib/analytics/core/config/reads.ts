import { analyticsConfig, type AnalyticsConfig } from "./analyticsConfig";

// What the app handed the analytics. A read before the app configures it is a mistake of the start, and throws.
export const getAnalyticsConfig = (): AnalyticsConfig => {
    const config = analyticsConfig.current;
    if (config === null) {
        throw new Error("The analytics is not configured: call configureAnalytics on start");
    }
    return config;
};
