import { createSlice, Slice } from "@reduxjs/toolkit";
import { ModalSliceInterface } from "./Slices";

const initialState: ModalSliceInterface = {
    showModal: false,
    showCongratulations: {
        show: false,
        content: "",
    },
    showLocation: false,
};

const modalSlice: Slice = createSlice({
    name: "showModalReducer",
    initialState,
    reducers: {
        setShowModal: (state, action) => {
            state.showModal = action.payload;
        },
        setLocationModal: (state, action) => {
            state.showLocation = action.payload;
        },
        setShowCongratulations: (state, action) => {
            state.showCongratulations.show = action.payload.show;
            state.showCongratulations.content = action.payload.content;
        },
    },
});

export const { setShowModal, setShowCongratulations, setLocationModal } =
    modalSlice.actions;
export default modalSlice.reducer;
