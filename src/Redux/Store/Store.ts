import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../RootReducer";
import { api } from "../Api/api";

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
