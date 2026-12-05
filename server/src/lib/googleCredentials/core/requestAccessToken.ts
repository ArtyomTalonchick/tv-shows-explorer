import { applicationDefault, type GoogleOAuthAccessToken } from "firebase-admin/app";

// Asks Application Default Credentials for an access token to Google's APIs. Rejects when there are no credentials, or
// they give no token.
export const requestAccessToken = async (): Promise<GoogleOAuthAccessToken> => {
    return await applicationDefault().getAccessToken();
};
