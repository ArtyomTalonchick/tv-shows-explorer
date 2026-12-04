export type SegmentedControlProps = {
    // The values to pick from, each shown as it is.
    options: readonly string[];
    value: string;
    onChange: (value: string) => void;
    // What is picked, for screen readers.
    label: string;
    disabled?: boolean;
};

type Segment = {
    option: string;
    checked: boolean;
    onClick: () => void;
};

type UsePresenterResult = Pick<SegmentedControlProps, "label" | "disabled"> & {
    segments: Segment[];
};

export const usePresenter = ({
    options,
    value,
    onChange,
    label,
    disabled,
}: SegmentedControlProps): UsePresenterResult => {
    return {
        label,
        disabled,
        segments: options.map((option) => ({
            option,
            checked: option === value,
            onClick: () => onChange(option),
        })),
    };
};
