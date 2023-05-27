export interface AuthInterface {
    userType: string;
    userMobileNo: string;
    userAccessToken: string;
    userFirebaseToken: string;
    isUserRegistered: boolean;
}

export interface SnackbarInterface {
    showAlert: boolean;
    message: string;
    severity: any;
}

export interface SelectOptionArrayInterface {
    _id: string;
    name: string;
}

export interface SelectOptionInterface {
    array: SelectOptionArrayInterface[];
    trainingLocationsArray: any[];
    allTrainingLocationsArray: any[];
}

export interface GetUserDetailsInterface {
    userData: any;
    allSports: any[];
    userTabination: string;
}

export interface ModalSliceInterface {
    showModal: boolean;
    showCongratulations: {
        show: boolean;
        content: string;
    };
}
