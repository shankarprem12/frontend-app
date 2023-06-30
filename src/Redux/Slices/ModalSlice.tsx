import { createSlice, Slice } from "@reduxjs/toolkit";
import { ModalSliceInterface } from "./Slices";

const initialState: ModalSliceInterface = {
    showModal: false,
    showLocation: false,
    showCongratulations: {
        show: false,
        content: "",
    },
    showBatchModal: {
        show: false,
        batch: {},
    },
    showAdminModal: false,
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
        setBatchDetailsModal: (state, action) => {
            state.showBatchModal = action.payload;
        },
        setShowCongratulations: (state, action) => {
            state.showCongratulations.show = action.payload.show;
            state.showCongratulations.content = action.payload.content;
        },
        setShowAdminModal: (state, action) => {
            state.showAdminModal = action.payload;
        },
    },
});

export const {
    setShowModal,
    setLocationModal,
    setBatchDetailsModal,
    setShowCongratulations,
    setShowAdminModal,
} = modalSlice.actions;
export default modalSlice.reducer;
