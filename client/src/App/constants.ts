// The error under an email field whose value is not an email, on the sign-in and the sign-up forms.
export const EMAIL_FORMAT_ERROR = "Enter an email like name@example.com";

// The form alert when the server did not answer a sign-in or a sign-up.
export const SERVER_FAILED_ALERT = "Couldn’t reach the server. Check your connection and try again.";

// The view transition names of the sign-in and sign-up card: its frame, which changes its height between the two
// pages, and its content, which changes after it. Their styles are in `RouterTransition/AuthCardTransition`.
export const AUTH_CARD_NAME = "auth-card";
export const AUTH_CARD_CONTENT_NAME = "auth-card-content";
