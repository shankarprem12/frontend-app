import { createSlice, Slice } from "@reduxjs/toolkit";
import { SnackbarInterface } from "./Slices";

const initialState: SnackbarInterface = {
    showAlert: false,
    message: "",
    severity: "",
};

const snackbarSlice: Slice = createSlice({
    name: "snackbarSlice",
    initialState,
    reducers: {
        openAlert: (state, action) => {
            state.showAlert = true;
            state.message = action.payload.message;
            state.severity = action.payload.severity;
        },

        closeAlert: (state, action) => {
            state.showAlert = false;
            state.message = action.payload.message;
            state.severity = action.payload.severity;
        },
    },
});

export const { openAlert, closeAlert } = snackbarSlice.actions;
export default snackbarSlice.reducer;
