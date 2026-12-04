import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon, type IconName } from "~/ui-kit/Icon/Icon";

export type FieldButtonProps = {
    icon: IconName;
    // What the button does, for screen readers: it shows only its icon.
    label: string;
    onClick: () => void;
    disabled?: boolean;
};

// .field__toggle of design/library: an icon button inside the frame of a text field, after its input — the eye of a
// password, the Clear of a field.
export const FieldButton: FC<FieldButtonProps> = ({ icon, label, onClick, disabled }) => {
    return (
        <chakra.button
            type="button"
            aria-label={label}
            onClick={onClick}
            disabled={disabled}
            display="grid"
            placeItems="center"
            boxSize="10"
            flex="none"
            rounded="sm"
            color="fg.muted"
            cursor="pointer"
            _hover={{ bg: "bg.muted", color: "fg" }}
            _disabled={{ cursor: "not-allowed" }}
        >
            <Icon name={icon} boxSize="5" />
        </chakra.button>
    );
};
