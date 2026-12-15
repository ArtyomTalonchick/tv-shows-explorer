// What the client and the server share, a folder per subject and a file per schema: the Zod schemas of the API and
// the types they give, the rule of valid credentials, the feature flags and the activity events. The index names what
// the apps take; a schema that only builds another one here (`userSchema` inside `sessionResponseSchema`) stays
// inside, and only its type leaves. A subject with parts of its own picks its API in its own index.
export { MAX_ACTIVITY_BATCH, activityBatchSchema, type ActivityBatch } from "./activity/activityBatchSchema";
export type { ActivityEventName } from "./activity/activityEvents";
export { activityEventSchema, type ActivityEvent, type ActivityPayload } from "./activity/activityEventSchema";
export { activityEventsPageSchema, type ActivityEventsPage } from "./activity/activityEventsPageSchema";
export { activityUsersSchema, type ActivityUsers } from "./activity/activityUsersSchema";
export type { FailureReason } from "./activity/failureReasonSchema";
export { PASSWORD_MIN_LENGTH, credentialsSchema, type Credentials } from "./credentials/credentialsSchema";
export { addFavoriteBodySchema, type AddFavoriteBody } from "./favorites/addFavoriteBodySchema";
export { favoriteSchema, type Favorite } from "./favorites/favoriteSchema";
export { toFavorite } from "./favorites/toFavorite";
export { featureFlags, featureFlagsSchema, type FeatureFlagName, type FeatureFlags } from "./featureFlags";
export { healthResponseSchema, type HealthResponse } from "./health/healthResponseSchema";
export { HttpError, fetchJson, type JsonRequestInit } from "./http";
export { wholeNumberTextSchema } from "./primitives/wholeNumberTextSchema";
export { refreshBodySchema, type RefreshBody } from "./session/refreshBodySchema";
export { sessionResponseSchema, type SessionResponse } from "./session/sessionResponseSchema";
export type { SessionTokens } from "./session/sessionTokensSchema";
export type { User } from "./session/userSchema";
export type { GenreCount } from "./shows/genreCountSchema";
export { showSchema, type Show } from "./shows/showSchema";
export { showsPageSchema, type ShowsPage } from "./shows/showsPageSchema";
export { showsQuerySchema, type ShowsQuery } from "./shows/showsQuerySchema";
