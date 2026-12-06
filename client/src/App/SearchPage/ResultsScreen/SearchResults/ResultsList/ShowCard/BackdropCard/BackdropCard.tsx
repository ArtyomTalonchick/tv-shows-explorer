import { Box, chakra } from "@chakra-ui/react";
import type { Show } from "@tv-shows-explorer/shared";
import type { FC } from "react";
import { FavoriteToggle } from "~/App/_components/FavoriteToggle/FavoriteToggle";
import { BlurredBackground } from "./BlurredBackground/BlurredBackground";
import { SharpPoster } from "./SharpPoster/SharpPoster";
import { ShowDetails } from "./ShowDetails/ShowDetails";

export type BackdropCardProps = {
    show: Show;
};

// The backdrop card, BackdropCard of design/library: the poster, blurred and darkened, is the background; the sharp
// poster on the left, the details on the right, the bookmark in the top-right corner. Two columns on desktop, one on
// a phone, where the poster shrinks to sizes.thumb. The bookmark is beside the link, not in it: a button inside a
// link is not allowed.
export const BackdropCard: FC<BackdropCardProps> = ({ show }) => {
    return (
        <Box position="relative" minW="0">
            <chakra.a
                href={show.url}
                target="_blank"
                rel="noreferrer"
                className="group"
                position="relative"
                isolation="isolate"
                display="flex"
                alignItems="center"
                gap={{ base: "4", md: "6" }}
                minW="0"
                py={{ base: "3", md: "4" }}
                pl={{ base: "3", md: "4" }}
                pr={{ base: "12", md: "16" }}
                overflow="hidden"
                borderWidth="1px"
                borderColor="border"
                rounded={{ base: "md", md: "lg" }}
                bg="bg.subtle"
                color="inherit"
                boxShadow="poster"
                transition="border-color {durations.fast} {easings.standard}"
                _hover={{ borderColor: "fg.subtle" }}
                _after={{ content: '""', position: "absolute", inset: "0", zIndex: "-1", bg: "bg.veil" }}
                focusVisibleRing="none"
                _focusVisible={{ outline: "3px solid", outlineColor: "accent.solid", outlineOffset: "3px" }}
            >
                <BlurredBackground show={show} />
                <SharpPoster show={show} />
                <ShowDetails show={show} />
            </chakra.a>
            <Box position="absolute" top={{ base: "2", md: "4" }} right={{ base: "2", md: "4" }}>
                <FavoriteToggle show={show} />
            </Box>
        </Box>
    );
};
