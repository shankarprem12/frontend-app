import { createSlice, Slice } from "@reduxjs/toolkit";

import { SideDrawerInterface } from "./Slices";

const initialState: SideDrawerInterface = {
    showDrawer: false,
};

const sidebarSlice: Slice = createSlice({
    name: "sideDrawerSlice",
    initialState,
    reducers: {
        openSidebar: (state, action) => {
            state.showDrawer = action.payload;
        },

        closeSidebar: (state, action) => {
            state.showDrawer = action.payload;
        },
    },
});

export const { openSidebar, closeSidebar } = sidebarSlice.actions;
export default sidebarSlice.reducer;
