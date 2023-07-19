import { useDispatch, useSelector } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";

import { SideDrawerInterface } from "../../Redux/Slices/Slices";
import { closeSidebar } from "../../Redux/Slices/SideDrawerSlice";

import SideDrawer from "../Admin/SideDrawer";
import { SliderDrawerInterface } from "./SidebarComponent";
import { SelectorInterface } from "../..";

function SidebarComponent({ setOpen, width, children }: SliderDrawerInterface) {
    const dispatch = useDispatch();

    const selector = useSelector((store: SelectorInterface) => store);
    const open = selector.sidebarSlice.showDrawer

    return (
        <SideDrawer
            open={open}
            direction="left"
            setOpen={setOpen}
            width={width}
        >
            {/* <CloseIcon
                sx={{ margin: "0.75rem" }}
                onClick={() => dispatch(closeSidebar(false))}
            /> */}
            <div>{children}</div>
        </SideDrawer>
    );
}
export default SidebarComponent;
