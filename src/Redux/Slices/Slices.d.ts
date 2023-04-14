export interface AuthInterface {
    userType: string;
    userToken: string;
    userMobileNo: string;
    userIsFormFilled: boolean;
}

export interface SnackbarInterface {
    showAlert: boolean;
    message: string;
    severity: string;
}
