// Whether the app runs installed, from the home screen, rather than in a tab of the browser. iOS tells it by
// `navigator.standalone`, the other browsers by the display mode.
export const getIsInstalled = (): boolean => {
    const iosNavigator = navigator as Navigator & { standalone?: boolean };

    return matchMedia("(display-mode: standalone)").matches || iosNavigator.standalone === true;
};
