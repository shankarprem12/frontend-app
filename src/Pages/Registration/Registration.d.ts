export interface FormSubmitArgumentsInterface {
    role: string;
    setLoading: (value: any) => void;
    bodyData: RegisterPlayerInterface | RegisterCoachInterface;
}

export interface UserFormSubmitPropInterface {
    userFormSubmit: (value: FormSubmitArgumentsInterface) => void;
}
