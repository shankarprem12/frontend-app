import { createSlice, Slice } from "@reduxjs/toolkit";
import { SideDrawerSliceInterface } from "./Slices";

const initialState: SideDrawerSliceInterface = {
    showDrawer: false,
};

const sidebarSlice: Slice = createSlice({
    name: "sideDrawerSlice",
    initialState,
    reducers: {
        openCloseSidebar: (state, action) => {
            state.showDrawer = action.payload;
        },
    },
});

export const { openCloseSidebar } = sidebarSlice.actions;
export default sidebarSlice.reducer;
