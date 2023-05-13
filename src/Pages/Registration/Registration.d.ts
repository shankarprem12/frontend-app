export interface FormSubmitArgumentsInterface {
    role: string;
    reset: any;
    userSignUpAndLogin: any;
    setLoading?: (value: any) => void;
    bodyData: RegisterPlayerInterface | RegisterCoachInterface;
    defaultValues: RegisterPlayerInterface | RegisterCoachInterface;
}

export interface UserFormSubmitPropInterface {
    userFormSubmit: (value: FormSubmitArgumentsInterface) => void;
}
