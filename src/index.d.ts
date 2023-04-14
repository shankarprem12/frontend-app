import { AuthInterface, SnackbarInterface } from "./Redux/Slices/Slices";

export interface SelectorInterface {
    authSlice: AuthInterface;
    snackbarSlice: SnackbarInterface;
}
