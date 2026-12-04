export type SwitchProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
    // What the switch turns on and off, for screen readers: the On / Off beside it says only its state.
    label: string;
    disabled?: boolean;
};

type UsePresenterResult = Omit<SwitchProps, "onChange"> & {
    stateText: string;
    handleClick: () => void;
};

export const usePresenter = ({ checked, onChange, ...rest }: SwitchProps): UsePresenterResult => {
    return {
        ...rest,
        checked,
        stateText: checked ? "On" : "Off",
        handleClick: () => onChange(!checked),
    };
};
