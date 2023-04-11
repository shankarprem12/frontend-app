//@ts-nocheck
export interface ButtonPropsInterface {
    name: string;
    disabled: boolean;
    padding: string;
    fontSize: string;
    applyWidth: boolean;
    type: "submit" | "reset" | "button" | undefined;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface ButtonStyledInterface {
    padding: string;
    fontSize: string;
    applyWidth: boolean;
    hasImage?: boolean;
}
