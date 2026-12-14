import { render, screen } from "@testing-library/react";
import { PageTransition } from "../PageTransition";

describe("PageTransition", () => {
    it("keeps the page when the address changes inside it", () => {
        const { rerender } = render(
            <PageTransition page="analytics">
                <p>Choose a user</p>
            </PageTransition>,
        );
        const before = screen.getByText("Choose a user");

        rerender(
            <PageTransition page="analytics">
                <p>anna@example.com</p>
            </PageTransition>,
        );

        expect(screen.getByText("anna@example.com")).toBe(before);
    });

    it("replaces the page when another one comes", () => {
        const { rerender } = render(
            <PageTransition page="flags">
                <p>Page</p>
            </PageTransition>,
        );
        const before = screen.getByText("Page");

        rerender(
            <PageTransition page="analytics">
                <p>Page</p>
            </PageTransition>,
        );

        expect(screen.getByText("Page")).not.toBe(before);
    });
});
