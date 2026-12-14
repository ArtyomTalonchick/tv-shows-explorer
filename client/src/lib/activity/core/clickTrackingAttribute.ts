// The attribute that marks a control whose click is reported: `data-activity="<target>"`; every `data-activity-*` of
// the control tells more of it. The listener reads it (`readTrackedClick`); the View of a control writes it, as any attribute.
export const CLICK_TRACKING_ATTRIBUTE = "data-activity";
