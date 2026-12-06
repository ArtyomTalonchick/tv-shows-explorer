import { chakra } from "@chakra-ui/react";
import type { Show } from "@tv-shows-explorer/shared";
import type { FC } from "react";

export type BlurredBackgroundProps = {
    show: Pick<Show, "image">;
};

// The background of a backdrop card: its poster, blurred and grown so the blur has no edge; it grows a little more on
// the card's hover. The card's veil darkens it under the text. Nothing for a show with no poster.
export const BlurredBackground: FC<BlurredBackgroundProps> = ({ show }) => {
    if (show.image === null) {
        return null;
    }
    return (
        <chakra.img
            src={show.image}
            alt=""
            loading="lazy"
            position="absolute"
            inset="0"
            zIndex="-2"
            w="full"
            h="full"
            objectFit="cover"
            filter="blur({blurs.backdrop})"
            transform="scale(1.3)"
            transition="transform {durations.normal} {easings.standard}"
            _groupHover={{ transform: "scale(1.4)" }}
            _motionReduce={{ transition: "none" }}
        />
    );
};
