import type { FC } from "react";
import { EarlierFailed } from "./EarlierFailed/EarlierFailed";
import { EarlierLoading } from "./EarlierLoading/EarlierLoading";
import { EarlierTrigger } from "./EarlierTrigger/EarlierTrigger";
import { HistoryStart } from "./HistoryStart/HistoryStart";
import { usePresenter, type EarlierContent } from "./_logic/usePresenter";

// What the end of the history shows, by where its earlier events are.
const CONTENTS = {
    more: EarlierTrigger,
    loading: EarlierLoading,
    failed: EarlierFailed,
    end: HistoryStart,
} satisfies Record<EarlierContent, FC>;

// The end of the history of design/v0.5: the earlier events load by themselves once it is scrolled to, on a desktop as
// on a phone, and the first event ends it.
export const EarlierEvents: FC = () => {
    const content = usePresenter();
    const Content = CONTENTS[content];

    return <Content />;
};
