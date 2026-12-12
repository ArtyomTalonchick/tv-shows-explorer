import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { activityUsersStore } from "../activityUsersStore";
import { getHasEvents } from "../reads";

const USER: ActivityUsers["users"][number] = {
    id: "u1",
    email: "anna@example.com",
    createdAt: 500,
    count: 3,
    lastAt: 1000,
};

const GUEST: ActivityUsers["guests"][number] = { id: "g1", count: 12, lastAt: 2000 };

describe("activityUsersStore reads", () => {
    it.each([
        ["a guest's events", [GUEST], [], true],
        ["a user's events", [], [USER], true],
        ["no events at all", [], [], false],
    ])("tells whether there are events, for %s", (_, guests, users, expected) => {
        activityUsersStore.setState({ guests, users });

        expect(getHasEvents()).toBe(expected);
    });
});
