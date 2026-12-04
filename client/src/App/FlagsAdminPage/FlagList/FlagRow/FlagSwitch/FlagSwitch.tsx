import type { FC } from "react";
import { Switch } from "~/ui-kit/Switch/Switch";
import { usePresenter, type FlagSwitchProps } from "./_logic/usePresenter";

export type { FlagSwitchProps } from "./_logic/usePresenter";

// The control of a toggle flag: a switch with the flag's value.
export const FlagSwitch: FC<FlagSwitchProps> = (props) => {
    const switchProps = usePresenter(props);

    return <Switch {...switchProps} />;
};
