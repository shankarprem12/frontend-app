export interface SliderDrawerInterface {
    setOpen: (value: boolean) => void;
    open: boolean;
    width?: number;
    children: JSX.Element | JSX.Element[];
}
