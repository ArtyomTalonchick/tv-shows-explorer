import type { ReactNode } from "react";

export type ChipProps = {
    children: ReactNode;
    onClick: () => void;
    // The number after the label, in a lighter weight.
    count?: number;
    selected?: boolean;
    disabled?: boolean;
};

type UsePresenterResult = Omit<ChipProps, "selected" | "count"> & {
    // The number as it is shown; `null` when the chip has none.
    count: string | null;
    // A toggle button: screen readers hear «pressed», and the filled style (`_pressed`) follows it.
    ariaPressed: boolean;
};

export const usePresenter = ({ selected = false, count, ...rest }: ChipProps): UsePresenterResult => {
    return {
        ...rest,
        count: count === undefined ? null : String(count),
        ariaPressed: selected,
    };
};
