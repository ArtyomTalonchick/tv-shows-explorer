export type SegmentedControlProps = {
    // The values to pick from, each shown as it is.
    options: readonly string[];
    value: string;
    onChange: (value: string) => void;
    // What is picked, for screen readers.
    label: string;
    disabled?: boolean;
    // A change is on its way: the picked value spins, and the segments take no more presses.
    loading?: boolean;
};

type Segment = {
    option: string;
    checked: boolean;
    loading: boolean;
    onClick: () => void;
};

type UsePresenterResult = Pick<SegmentedControlProps, "label" | "disabled"> & {
    loading: boolean;
    segments: Segment[];
};

export const usePresenter = ({
    options,
    value,
    onChange,
    label,
    disabled,
    loading = false,
}: SegmentedControlProps): UsePresenterResult => {
    const select = (option: string): void => {
        if (loading) {
            return;
        }
        onChange(option);
    };

    return {
        label,
        disabled,
        loading,
        segments: options.map((option) => ({
            option,
            checked: option === value,
            loading: loading && option === value,
            onClick: () => select(option),
        })),
    };
};
