//@ts-nocheck
export interface ButtonPropsType {
    name: string;
    disabled: boolean;
    padding: string;
    fontSize: string;
    applyWidth: boolean;
    type: "submit" | "reset" | "button" | undefined;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface ButtonStyledType {
    padding: string;
    fontSize: string;
    applyWidth: boolean;
}
