export interface SliderDrawerInterface {
    setOpen: (value: boolean) => void;
    open: boolean;
    children: JSX.Element | JSX.Element[];
}
