import type { FC } from "react";
import { EarlierNote } from "../_components/EarlierNote/EarlierNote";
import { usePresenter } from "./_logic/usePresenter";

// The whole history shown: the last line says where it starts.
export const HistoryStart: FC = () => {
    const note = usePresenter();

    if (note === null) {
        return null;
    }
    return <EarlierNote note={note} />;
};
