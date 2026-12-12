import { trackEvent } from "~/lib/activity/core/trackEvent/trackEvent";
import { clickListeningState } from "../clickListeningState";
import { listenToClicks } from "../listenToClicks";

vi.mock("~/lib/activity/core/trackEvent/trackEvent", () => ({ trackEvent: vi.fn() }));

// Puts the markup into the page and returns the element of the selector.
const render = (html: string, selector: string): Element => {
    document.body.innerHTML = html;
    const element = document.querySelector(selector);
    if (element === null) {
        throw new Error(`no ${selector} in the markup`);
    }
    return element;
};

const click = (element: Element): void => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
};

describe("listenToClicks", () => {
    beforeAll(() => {
        listenToClicks();
    });

    beforeEach(() => {
        vi.mocked(trackEvent).mockClear();
    });

    it("reports a click on a marked control with its target and data", () => {
        click(render('<button data-activity="heart" data-activity-show-id="42" data-activity-place="list">', "button"));

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", {
            target: "heart",
            data: { showId: "42", place: "list" },
        });
    });

    it("reports a click inside a marked control as the control's", () => {
        click(render('<button data-activity="favoritesOpener"><svg><path></path></svg> Favourites</button>', "path"));

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "favoritesOpener", data: {} });
    });

    it("reports nothing for a control with no mark", () => {
        click(render('<button data-testid="plain">Search</button>', "button"));

        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("never reads the text or the value of the control", () => {
        click(render('<input data-activity="query" value="secret" data-other="x">', "input"));

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "query", data: {} });
    });

    it("reports a click that the control stops", () => {
        const button = render('<button data-activity="favoritesOpener">', "button");
        button.addEventListener("click", (event) => event.stopPropagation());

        click(button);

        expect(trackEvent).toHaveBeenCalledOnce();
    });

    it("sets one listener however often it is called", () => {
        listenToClicks();

        click(render('<button data-activity="favoritesOpener">', "button"));

        expect(clickListeningState.listening).toBe(true);
        expect(trackEvent).toHaveBeenCalledOnce();
    });
});
