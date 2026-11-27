// The selector of a view transition of a type, as `withViewTransition` starts it: the styles of a scenario nest
// under it (`&::view-transition-old(root)`), so they apply to that scenario only.
export const viewTransitionTypeSelector = (type: string): string => {
    return `html:active-view-transition-type(${type})`;
};
