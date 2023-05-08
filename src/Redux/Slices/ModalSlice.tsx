import { createSlice, Slice } from "@reduxjs/toolkit";
import { ModalSliceInterface } from "./Slices";

const initialState: ModalSliceInterface = {
    showModal: false,
};

const modalSlice: Slice = createSlice({
    name: "showModalReducer",
    initialState,
    reducers: {
        setShowModal: (state, action) => {
            state.showModal = action.payload;
        },
    },
});

export const { setShowModal } = modalSlice.actions;
export default modalSlice.reducer;
