import { chakra } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";
import { NavLink } from "react-router";
import { Icon, type IconName } from "~/ui-kit/Icon/Icon";

type AdminNavItemProps = {
    to: string;
    icon: IconName;
    children: ReactNode;
};

// .admin-nav__item of design/v0.5: a page of the admin area. The router marks the current page (`aria-current`),
// a page below it too.
export const AdminNavItem: FC<AdminNavItemProps> = ({ to, icon, children }) => {
    return (
        <chakra.a
            asChild
            display="inline-flex"
            alignItems="center"
            gap="2"
            rounded="full"
            py="2"
            px={{ base: "3", md: "4" }}
            color="fg.muted"
            fontSize="sm"
            fontWeight="semibold"
            lineHeight="tight"
            textDecoration="none"
            whiteSpace="nowrap"
            transition="background {durations.fast} {easings.standard}, color {durations.fast} {easings.standard}"
            focusVisibleRing="outside"
            focusRingColor="accent.solid"
            _hover={{ bg: "bg.muted", color: "fg" }}
            _currentPage={{ bg: "bg.muted", color: "fg", "& svg": { color: "accent.fg" } }}
        >
            <NavLink to={to}>
                <Icon name={icon} boxSize="4" />
                {children}
            </NavLink>
        </chakra.a>
    );
};
