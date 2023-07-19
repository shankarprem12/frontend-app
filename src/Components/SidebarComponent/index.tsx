import { useSelector } from "react-redux";

import SideDrawer from "../Admin/SideDrawer";
import { SliderDrawerInterface } from "./SidebarComponent";
import { SelectorInterface } from "../..";

function SidebarComponent({ setOpen, width, children }: SliderDrawerInterface) {
    const selector = useSelector((store: SelectorInterface) => store);
    const open = selector.sidebarSlice.showDrawer;

    return (
        <SideDrawer
            open={open}
            direction="left"
            setOpen={setOpen}
            width={width}
        >
            <div>{children}</div>
        </SideDrawer>
    );
}
export default SidebarComponent;
