import { analyticsUsersSchema } from "../analyticsUsersSchema";

const user = {
    id: "3b241101-e2bb-4255-8caf-4136c566a962",
    email: "ann@example.com",
    createdAt: 1764633600000,
    count: 12,
    lastAt: 1765200000000,
};

describe("analyticsUsersSchema", () => {
    it.each([
        { case: "the guests and a user", answer: { anonymous: { count: 3, lastAt: 1765200000000 }, users: [user] } },
        { case: "no guests and no users", answer: { anonymous: null, users: [] } },
    ])("reads $case", ({ answer }) => {
        expect(analyticsUsersSchema.parse(answer)).toEqual(answer);
    });

    it.each([
        { case: "a negative count", answer: { anonymous: null, users: [{ ...user, count: -1 }] } },
        { case: "a user with no email", answer: { anonymous: null, users: [{ ...user, email: undefined }] } },
        { case: "no anonymous group at all", answer: { users: [] } },
    ])("fails on $case", ({ answer }) => {
        expect(analyticsUsersSchema.safeParse(answer).success).toBe(false);
    });
});
