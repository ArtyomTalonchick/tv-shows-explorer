import { activityUsersSchema } from "../activityUsersSchema";

const user = {
    id: "3b241101-e2bb-4255-8caf-4136c566a962",
    email: "ann@example.com",
    createdAt: 1764633600000,
    count: 12,
    lastAt: 1765200000000,
};

const guest = { id: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a", count: 3, lastAt: 1765200000000 };

describe("activityUsersSchema", () => {
    it.each([
        { case: "a guest and a user", answer: { guests: [guest], users: [user] } },
        { case: "no guests and no users", answer: { guests: [], users: [] } },
    ])("reads $case", ({ answer }) => {
        expect(activityUsersSchema.parse(answer)).toEqual(answer);
    });

    it.each([
        { case: "a negative count", answer: { guests: [{ ...guest, count: -1 }], users: [] } },
        { case: "a user with no email", answer: { guests: [], users: [{ ...user, email: undefined }] } },
        { case: "no guests at all", answer: { users: [] } },
    ])("fails on $case", ({ answer }) => {
        expect(activityUsersSchema.safeParse(answer).success).toBe(false);
    });
});
