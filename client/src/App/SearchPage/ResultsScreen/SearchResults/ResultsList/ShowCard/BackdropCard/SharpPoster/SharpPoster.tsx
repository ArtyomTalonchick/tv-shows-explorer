import { Box, chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { usePresenter, type SharpPosterProps } from "./_logic/usePresenter";

export type { SharpPosterProps } from "./_logic/usePresenter";

// The sharp poster on the left of a backdrop card, or «No poster» in its place: sizes.cardPoster wide, sizes.thumb
// on a phone.
export const SharpPoster: FC<SharpPosterProps> = (props) => {
    const { imageSrc, imageAlt } = usePresenter(props);

    return (
        <Box
            position="relative"
            w={{ base: "thumb", md: "cardPoster" }}
            aspectRatio="2 / 3"
            flex="none"
            overflow="hidden"
            rounded={{ base: "sm", md: "md" }}
            bg="bg.muted"
            boxShadow="poster"
        >
            {imageSrc ? (
                <chakra.img
                    src={imageSrc}
                    alt={imageAlt}
                    loading="lazy"
                    display="block"
                    w="full"
                    h="full"
                    objectFit="cover"
                />
            ) : (
                <Box
                    position="absolute"
                    inset="0"
                    display="grid"
                    placeContent="center"
                    justifyItems="center"
                    gap="2"
                    color="fg.subtle"
                    fontSize="sm"
                >
                    <Icon name="film" boxSize="8" strokeWidth="1.5" />
                    No poster
                </Box>
            )}
        </Box>
    );
};
