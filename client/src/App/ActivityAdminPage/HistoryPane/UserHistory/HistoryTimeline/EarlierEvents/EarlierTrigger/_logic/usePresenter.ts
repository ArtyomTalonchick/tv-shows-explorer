import { useEffect, useRef, type RefObject } from "react";
import { useParams } from "react-router";
import { loadEarlierEvents } from "~/tasks/activityAdmin/loadEarlierEvents";

// Asks for the earlier events of the chosen user once the mark is on screen. The mark shows again after each page, and
// a new observer tells at once whether it is still on screen, so a short history reads on until it fills the pane.
export const usePresenter = (): RefObject<HTMLDivElement | null> => {
    // The history shows only with an id in the address.
    const { id = "" } = useParams();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mark = ref.current;
        if (mark === null) {
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) {
                void loadEarlierEvents(id);
            }
        });
        observer.observe(mark);
        return () => observer.disconnect();
    }, [id]);

    return ref;
};
