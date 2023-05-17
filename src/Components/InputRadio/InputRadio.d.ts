export interface InputRadioInterface {
    id: string;
    label: string;
    errorMsg: string;
    registerWith: string;
    register: UseFormRegister<TFieldValues>;
}
