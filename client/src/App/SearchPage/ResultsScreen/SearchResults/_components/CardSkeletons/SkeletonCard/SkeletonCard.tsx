import type { FC } from "react";
import type { ShowCardDesign } from "~/types/ShowCardDesign";
import { BackdropSkeleton } from "./BackdropSkeleton/BackdropSkeleton";
import { PosterSkeleton } from "./PosterSkeleton/PosterSkeleton";
import { usePresenter } from "./_logic/usePresenter";

const SKELETONS = {
    poster: PosterSkeleton,
    backdrop: BackdropSkeleton,
} satisfies Record<ShowCardDesign, FC>;

// The placeholder of a show card while results load, in the design of the showCard flag.
export const SkeletonCard: FC = () => {
    const { design } = usePresenter();
    const Skeleton = SKELETONS[design];

    return <Skeleton />;
};
