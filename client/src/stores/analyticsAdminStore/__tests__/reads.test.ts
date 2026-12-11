import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { analyticsAdminStore } from "../analyticsAdminStore";
import { getHasEvents } from "../reads";

const USER: AnalyticsUsers["users"][number] = {
    id: "u1",
    email: "anna@example.com",
    createdAt: 500,
    count: 3,
    lastAt: 1000,
};

describe("analyticsAdminStore reads", () => {
    it.each([
        ["a guest's events", { count: 12, lastAt: 2000 }, [], true],
        ["a user's events", null, [USER], true],
        ["no events at all", null, [], false],
    ])("tells whether there are events, for %s", (_, anonymous, users, expected) => {
        analyticsAdminStore.setState({ anonymous, users });

        expect(getHasEvents()).toBe(expected);
    });
});
