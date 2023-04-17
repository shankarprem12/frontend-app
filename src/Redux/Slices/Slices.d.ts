export interface AuthInterface {
    userType: string;
    userToken: string;
    userMobileNo: string;
    userIsFormFilled: boolean;
    isUserRegistered: boolean;
}

export interface SnackbarInterface {
    showAlert: boolean;
    message: string;
    severity: string;
}
