import type { FC } from "react";
import { SegmentedControl } from "~/ui-kit/SegmentedControl/SegmentedControl";
import { usePresenter, type FlagSegmentsProps } from "./_logic/usePresenter";

export type { FlagSegmentsProps } from "./_logic/usePresenter";

// The control of a choice flag: segments of its options, with the flag's value picked.
export const FlagSegments: FC<FlagSegmentsProps> = (props) => {
    const segmentsProps = usePresenter(props);

    return <SegmentedControl {...segmentsProps} />;
};
