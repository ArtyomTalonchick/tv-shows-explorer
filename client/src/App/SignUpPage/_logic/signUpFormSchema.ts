import { credentialsSchema } from "@tv-shows-explorer/shared";
import { z } from "zod";

const signUpFieldsSchema = credentialsSchema.extend({
    passwordConfirmation: z.string(),
});

const passwordsSchema = signUpFieldsSchema.pick({ password: true, passwordConfirmation: true });

// The sign-up form: the credentials by the shared rule, and the password typed again. The two passwords are compared
// once both pass their own rules, so a short password shows only its own error, and the comparison runs even while
// the email is wrong. The confirmation is the client's alone: the request sends only the credentials.
export const signUpFormSchema = signUpFieldsSchema.refine(
    ({ password, passwordConfirmation }) => password === passwordConfirmation,
    {
        path: ["passwordConfirmation"],
        when: (payload) => passwordsSchema.safeParse(payload.value).success,
    },
);

export type SignUpForm = z.infer<typeof signUpFormSchema>;
