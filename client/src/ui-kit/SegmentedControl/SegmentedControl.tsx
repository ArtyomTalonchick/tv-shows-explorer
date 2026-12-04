import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { SegmentItem } from "./SegmentItem/SegmentItem";
import { usePresenter, type SegmentedControlProps } from "./_logic/usePresenter";

export type { SegmentedControlProps } from "./_logic/usePresenter";

// .segments of design/library: one value of a few, side by side in a round frame.
export const SegmentedControl: FC<SegmentedControlProps> = (props) => {
    const { label, disabled, loading, segments } = usePresenter(props);

    return (
        <chakra.div
            role="radiogroup"
            aria-label={label}
            aria-busy={loading}
            display="inline-flex"
            gap="1"
            p="1"
            borderWidth="1px"
            borderColor="border"
            rounded="full"
            bg="bg"
        >
            {segments.map((segment) => (
                <SegmentItem key={segment.option} disabled={disabled} {...segment} />
            ))}
        </chakra.div>
    );
};
