export interface SelectorInterface {
    authSlice: AuthInterface;
    snackbarSlice: SnackbarInterface;
}

export interface OpenSnackbarFunctionInterface {
    errorMsg: string;
    severity: string;
    dispatch: (value: any) => void;
    alertType: ({ message: string, severity: string }) => void;
}
