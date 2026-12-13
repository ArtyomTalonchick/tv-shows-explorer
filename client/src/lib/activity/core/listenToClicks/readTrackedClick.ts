import { CLICK_TRACKING_ATTRIBUTE } from "../clickTrackingAttribute";

// The prefix of the tracking attributes in an element's `dataset`: `data-activity-show-id` is `activityShowId` there.
const DATASET_PREFIX = "activity";

// What a tracked click tells: the target of the control, and each `data-activity-*` by its name in camelCase,
// `data-activity-show-id` as `showId`; no `data` for a control that tells nothing more. Only the tracking attributes are read, never the text or the value of the
// element.
type TrackedClick = {
    target: string;
    data?: Record<string, string>;
};

// The name of a data attribute in `data`: `activityShowId` of the dataset is `showId`.
const toDataKey = (datasetKey: string): string => {
    const rest = datasetKey.slice(DATASET_PREFIX.length);
    return rest.charAt(0).toLowerCase() + rest.slice(1);
};

const isDataAttribute = (datasetKey: string): boolean => {
    return datasetKey.startsWith(DATASET_PREFIX) && datasetKey !== DATASET_PREFIX;
};

// The tracked click of the closest marked control around the clicked element, itself included; `null` when none is
// marked.
export const readTrackedClick = (clicked: EventTarget | null): TrackedClick | null => {
    if (!(clicked instanceof Element)) {
        return null;
    }
    const marked = clicked.closest(`[${CLICK_TRACKING_ATTRIBUTE}]`);
    if (!(marked instanceof HTMLElement || marked instanceof SVGElement)) {
        return null;
    }
    const entries = Object.entries(marked.dataset).flatMap(([key, value]): [string, string][] =>
        isDataAttribute(key) && value !== undefined ? [[toDataKey(key), value]] : [],
    );
    const target = marked.getAttribute(CLICK_TRACKING_ATTRIBUTE) ?? "";
    if (entries.length === 0) {
        return { target };
    }
    return { target, data: Object.fromEntries(entries) };
};
