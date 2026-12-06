import type { Show } from "@tv-shows-explorer/shared";

export type SharpPosterProps = {
    show: Pick<Show, "name" | "image">;
};

type UsePresenterResult = {
    // `null`: «No poster» in its place.
    imageSrc: string | null;
    imageAlt: string;
};

export const usePresenter = ({ show: { name, image } }: SharpPosterProps): UsePresenterResult => {
    return { imageSrc: image, imageAlt: `${name} poster` };
};
