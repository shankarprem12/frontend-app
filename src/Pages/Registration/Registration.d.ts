export interface FormSubmitArgumentsInterface {
    role: string;
    token: string;
    reset: any;
    userLogin: any;
    defaultValues: RegisterPlayerInterface | RegisterCoachInterface;
}

export interface UserFormSubmitPropInterface {
    userFormSubmit: (value: FormSubmitArgumentsInterface) => void;
}
