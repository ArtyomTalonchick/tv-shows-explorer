import type { FeatureFlags } from "../featureFlagsSchema";
import { featureFlagsSchema } from "../featureFlagsSchema";

describe("featureFlagsSchema", () => {
    it("gives the poster cards, an open sign-up and no banner by default", () => {
        expect(featureFlagsSchema.parse({})).toEqual({ showCard: "poster", signUp: true, announcement: null });
    });

    it("gives the type of the values from the registry", () => {
        expectTypeOf<FeatureFlags>().toEqualTypeOf<{
            showCard: "poster" | "backdrop";
            signUp: boolean;
            announcement: string | null;
        }>();
    });

    it("reads the values of the flags", () => {
        const values: FeatureFlags = { showCard: "backdrop", signUp: false, announcement: "Maintenance on Sunday" };
        expect(featureFlagsSchema.parse(values)).toEqual(values);
    });

    it("drops an unknown flag", () => {
        expect(featureFlagsSchema.parse({ signUp: false, darkMode: true })).toEqual({
            showCard: "poster",
            signUp: false,
            announcement: null,
        });
    });

    it("trims a text and reads a blank one as no text", () => {
        expect(featureFlagsSchema.parse({ announcement: "  Maintenance  " }).announcement).toBe("Maintenance");
        expect(featureFlagsSchema.parse({ announcement: "   " }).announcement).toBeNull();
        expect(featureFlagsSchema.parse({ announcement: null }).announcement).toBeNull();
    });

    it.each([{ showCard: "grid" }, { showCard: null }, { signUp: "yes" }, { signUp: null }, { announcement: 5 }])(
        "fails on the wrong value %j",
        (values) => {
            expect(featureFlagsSchema.safeParse(values).success).toBe(false);
        },
    );
});
