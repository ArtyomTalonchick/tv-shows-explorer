import type { HTMLChakraProps } from "@chakra-ui/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import type { ShowCardDesign } from "~/types/ShowCardDesign";

// The props of the grid itself (`id`, `as`, `aria-busy`…) go to it as they are, after its own styles.
export type CardGridProps = HTMLChakraProps<"div">;

type UsePresenterResult = {
    // The design of the cards, which sets the columns.
    design: ShowCardDesign;
    gridProps: HTMLChakraProps<"div">;
};

export const usePresenter = (props: CardGridProps): UsePresenterResult => {
    return { design: useFeatureFlag("showCard"), gridProps: props };
};
