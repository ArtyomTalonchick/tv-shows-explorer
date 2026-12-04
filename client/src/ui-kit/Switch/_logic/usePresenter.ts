export type SwitchProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
    // What the switch turns on and off, for screen readers: the On / Off beside it says only its state.
    label: string;
    disabled?: boolean;
    // A change is on its way: the thumb spins where it now stands, and the switch takes no more presses.
    loading?: boolean;
};

// What the thumb shows: itself, or a spinner in its place.
export type SwitchThumb = "still" | "loading";

type UsePresenterResult = Omit<SwitchProps, "onChange" | "loading"> & {
    loading: boolean;
    thumb: SwitchThumb;
    stateText: string;
    handleClick: () => void;
};

export const usePresenter = ({ checked, onChange, loading = false, ...rest }: SwitchProps): UsePresenterResult => {
    const handleClick = (): void => {
        if (loading) {
            return;
        }
        onChange(!checked);
    };

    return {
        ...rest,
        checked,
        loading,
        thumb: loading ? "loading" : "still",
        stateText: checked ? "On" : "Off",
        handleClick,
    };
};
