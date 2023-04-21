export interface SelectorInterface {
    authSlice: AuthInterface;
    snackbarSlice: SnackbarInterface;
    selectOptionSlice: SelectOptionInterface;
}

export interface OpenSnackbarFunctionInterface {
    errorMsg: string;
    severity: string;
    dispatch: (value: any) => void;
    alertType: ({ message: string, severity: string }) => void;
}

export {};

declare global {
    interface Window {
        recaptchaVerifier: any;
        recaptchaWidgetId: any;
        grecaptcha: any;
    }
}
