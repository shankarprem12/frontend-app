import { KeyboardEvent, MouseEvent } from "react";
import { useDispatch } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";
import { Box, IconButton, SwipeableDrawer } from "@mui/material";

import { closeSidebar } from "../../../Redux/Slices/SideDrawerSlice";

import { SliderDrawerInterface } from "./SideDrawer";

function SideDrawer({
    setOpen,
    open,
    width,
    children,
    direction = "right",
}: SliderDrawerInterface) {
    const dispatch = useDispatch();
    const toggleDrawer =
        (open: boolean) => (event: KeyboardEvent | MouseEvent) => {
            if (
                event &&
                event.type === "keydown" &&
                ((event as KeyboardEvent).key === "Tab" ||
                    (event as KeyboardEvent).key === "Shift")
            ) {
                return;
            }
            setOpen(open);
        };

    return (
        <SwipeableDrawer
            anchor={direction}
            open={open}
            onClose={() => {
                toggleDrawer(false);
                dispatch(closeSidebar(false));
            }}
            onOpen={toggleDrawer(true)}
            sx={{ zIndex: 1202 }}
        >
            <Box
                sx={{
                    width: width || 500,
                    "& *": { fontFamily: "var(--admin-font) !important" },
                }}
                role="presentation"
            >
                {direction !== "left" && (
                    <IconButton
                        sx={{
                            float: "right",
                            margin: "5px 5px 0 0",
                            padding: "5px",
                            marginBottom: "-2rem",
                            marginTop: "1rem",
                        }}
                        onClick={() => toggleDrawer(false)}
                    >
                        <CloseIcon />
                    </IconButton>
                )}
                {children}
            </Box>
        </SwipeableDrawer>
    );
}

export default SideDrawer;
