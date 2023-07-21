export interface AuthInterface {
    userType: string;
    userMobileNo: string;
    userAccessToken: string;
    userFirebaseToken: string;
    isUserRegistered: boolean;
    isRefreshRefetching: boolean | null;
}

export interface AdminSliceInterface {
    playerPreferredSportsArray: any[];
    trainingLocationsArray: any[];
    sportExpertiseArray: any[];
    userProfileDetails: any;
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
    userLocation: {
        formattedAddress: string;
        lat: number;
        long: number;
    };
    isUserOn404Page: boolean;
    isErrorFetchingSports: boolean;
}

export interface ModalSliceInterface {
    showModal: boolean;
    showLocation: boolean;
    showCongratulations: {
        show: boolean;
        content: string;
    };
    showBatchModal: {
        show: boolean;
        batch: any;
    };
    showAdminModal: boolean;
}
export interface SideDrawerSliceInterface {
    showDrawer: boolean;
}
