export interface SliderDrawerInterface {
    setOpen: (value: boolean) => void;
    open: boolean;
    width?: number;
    direction?: "left" | "right";
    children: JSX.Element | JSX.Element[];
}
