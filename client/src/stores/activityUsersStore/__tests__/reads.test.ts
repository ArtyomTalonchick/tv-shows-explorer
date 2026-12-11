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

describe("activityUsersStore reads", () => {
    it.each([
        ["a guest's events", { count: 12, lastAt: 2000 }, [], true],
        ["a user's events", null, [USER], true],
        ["no events at all", null, [], false],
    ])("tells whether there are events, for %s", (_, anonymous, users, expected) => {
        activityUsersStore.setState({ anonymous, users });

        expect(getHasEvents()).toBe(expected);
    });
});
