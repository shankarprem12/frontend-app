export interface SliderDrawerInterface {
    setOpen: (value: boolean) => void;
    width?: number;
    direction?: "left" | "right";
    children: JSX.Element | JSX.Element[];
}
