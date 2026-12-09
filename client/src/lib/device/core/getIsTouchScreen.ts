// Whether the main pointer of the device is a touch screen, as on a phone or a tablet, rather than a mouse or a
// touchpad: read from the browser at this moment.
export const getIsTouchScreen = (): boolean => {
    return matchMedia("(pointer: coarse)").matches;
};
