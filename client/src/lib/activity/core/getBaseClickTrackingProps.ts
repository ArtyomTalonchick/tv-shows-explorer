import { CLICK_TRACKING_ATTRIBUTE } from "./clickTrackingAttribute";

// The name of a data attribute of a control whose click is reported: `data-activity-show-id`.
type DataAttribute = `${typeof CLICK_TRACKING_ATTRIBUTE}-${string}`;

// The props that make the click of a control reported: its target, of the type the app gives, and a `data-activity-*`
// for each field of its data.
export type BaseClickTrackingProps<Target extends string = string> = { [CLICK_TRACKING_ATTRIBUTE]: Target } & Record<
    DataAttribute,
    string
>;

// The name of an attribute of the data: `showId` is `data-activity-show-id`.
const toAttribute = (key: string): DataAttribute => {
    return `${CLICK_TRACKING_ATTRIBUTE}-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
};

// The props that make the click of a control reported, for a target of any type the app gives. `data` tells more of
// the click, by keys in camelCase, and the listener gives it back under the same keys (`readTrackedClick`).
export const getBaseClickTrackingProps = <Target extends string>(
    target: Target,
    data: Record<string, string> = {},
): BaseClickTrackingProps<Target> => {
    const attributes = Object.entries(data).map(([key, value]) => [toAttribute(key), value]);
    return { ...Object.fromEntries(attributes), [CLICK_TRACKING_ATTRIBUTE]: target };
};
