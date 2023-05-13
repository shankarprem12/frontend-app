export interface CoachRegisterFormPropsInterface {
    defaultValues?: PersonalCoachInterface | RegisterCoachInterface;
    userFormSubmit?: FormSubmitArgumentsInterface;
    setLoading?: (value: any) => void;
}
