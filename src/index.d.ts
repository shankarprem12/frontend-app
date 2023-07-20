export interface SelectorInterface {
    authSlice: AuthInterface;
    adminSlice: AdminSliceInterface;
    modalSlice: ModalSliceInterface;
    snackbarSlice: SnackbarInterface;
    sidebarSlice: SideDrawerSliceInterface;
    selectOptionSlice: SelectOptionInterface;
    getUserDetailsSlice: GetUserDetailsInterface;
}

export interface OpenSnackbarFunctionInterface {
    errorMsg: string;
    severity: string;
    dispatch: (value: any) => void;
    alertType: ({ message: string, severity: string }) => void;
}

export interface UserLocationIntreface {
    latitude: number;
    longitude: number;
}

declare global {
    interface Window {
        recaptchaVerifier: any;
        recaptchaWidgetId: any;
        grecaptcha: any;
    }
}
