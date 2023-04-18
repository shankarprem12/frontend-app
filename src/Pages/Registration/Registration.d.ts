export interface FormSubmitArgumentsInterface {
    role: string;
    reset: any;
    userSignUpAndLogin: any;
    firebaseToken: string;
    defaultValues: RegisterPlayerInterface | RegisterCoachInterface;
}

export interface UserFormSubmitPropInterface {
    userFormSubmit: (value: FormSubmitArgumentsInterface) => void;
}
