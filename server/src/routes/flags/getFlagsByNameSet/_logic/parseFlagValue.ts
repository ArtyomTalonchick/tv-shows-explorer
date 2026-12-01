import type { z } from "zod";
import { featureFlags } from "@tv-shows-explorer/shared";
import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";

// The value of one flag from the text of a link, checked by the schema of that flag: first the text itself, so
// `backdrop` stays a text, then the text read as JSON, so `false` becomes `false`. A text that is neither is refused
// with the error of the text, which names what the flag takes («expected boolean», the values of a choice).
export const parseFlagValue = (
    name: FeatureFlagName,
    text: string,
): z.ZodSafeParseResult<FeatureFlags[FeatureFlagName]> => {
    const schema = featureFlags[name].schema.unwrap();
    const asText = schema.safeParse(text);
    if (asText.success) {
        return asText;
    }
    // A text that is not JSON is read as itself, so it fails as the text did.
    const json = ((): unknown => {
        try {
            return JSON.parse(text) as unknown;
        } catch {
            return text;
        }
    })();
    const asJson = schema.safeParse(json);
    return asJson.success ? asJson : asText;
};
