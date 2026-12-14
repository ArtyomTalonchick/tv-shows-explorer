import { Spinner } from "@chakra-ui/react";
import type { FC } from "react";
import { EarlierNote } from "../_components/EarlierNote/EarlierNote";

// The earlier events on their way: a spinner line below the ones shown; the events come in its place.
export const EarlierLoading: FC = () => {
    return (
        <EarlierNote
            aria-busy="true"
            note={
                <>
                    <Spinner boxSize="4" borderWidth="2px" aria-hidden="true" />
                    Loading earlier events…
                </>
            }
        />
    );
};
