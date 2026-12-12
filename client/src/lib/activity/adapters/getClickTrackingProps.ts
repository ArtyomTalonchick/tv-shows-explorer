import type { ClickTarget } from "@tv-shows-explorer/shared";
import { getBaseClickTrackingProps, type BaseClickTrackingProps } from "../core/getBaseClickTrackingProps";

// The props that make the click of a control of the app reported: its target is one of the registry's.
export type ClickTrackingProps = BaseClickTrackingProps<ClickTarget>;

// The props that make the click of a control reported, spread on it:
// `<button {...getClickTrackingProps("favoritesOpener")}>`. It is the core typed by the registry's list of targets, so
// a target the server would refuse is a type error. `data` tells more of the click; never a text the user typed.
export const getClickTrackingProps = getBaseClickTrackingProps<ClickTarget>;
