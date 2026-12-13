import type { ReactNode } from "react";

// `data-*` attributes go to the button as they are.
export type ChipProps = Record<`data-${string}`, string> & {
    children: ReactNode;
    onClick: () => void;
    // The number after the label, in a lighter weight.
    count?: number;
    selected?: boolean;
    disabled?: boolean;
};

type UsePresenterResult = Pick<ChipProps, "children" | "onClick" | "disabled"> & {
    // The number as it is shown; `null` when the chip has none.
    count: string | null;
    // A toggle button: screen readers hear «pressed», and the filled style (`_pressed`) follows it.
    ariaPressed: boolean;
    // The `data-*` attributes, for the button.
    dataProps: Record<`data-${string}`, string>;
};

export const usePresenter = ({
    selected = false,
    count,
    children,
    onClick,
    disabled,
    ...dataProps
}: ChipProps): UsePresenterResult => {
    return {
        children,
        onClick,
        disabled,
        count: count === undefined ? null : String(count),
        ariaPressed: selected,
        dataProps,
    };
};
