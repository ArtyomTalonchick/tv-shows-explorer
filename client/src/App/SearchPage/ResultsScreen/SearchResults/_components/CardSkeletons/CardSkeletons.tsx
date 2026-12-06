import type { FC } from "react";
import { CARD_SKELETONS_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { CardGrid } from "../CardGrid/CardGrid";
import { SkeletonCard } from "./SkeletonCard/SkeletonCard";
import { usePresenter } from "./_logic/usePresenter";

// The card skeletons of a page while its answer loads, one per card of a page, in the grid of the cards.
export const CardSkeletons: FC = () => {
    const { skeletons } = usePresenter();

    return (
        <CardGrid id={CARD_SKELETONS_ID} aria-busy="true">
            {skeletons.map((key) => (
                <SkeletonCard key={key} />
            ))}
        </CardGrid>
    );
};
