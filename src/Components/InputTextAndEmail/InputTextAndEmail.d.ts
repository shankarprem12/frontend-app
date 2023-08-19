export interface InputTextAndEmailInterface {
    id: string;
    type: string;
    label: string;
    errorMsg: string;
    className?: string;
    textLength?: number;
    isRequired: boolean;
    placeholder?: string;
    // makeFieldDisable?: boolean;
    errors: FieldError | undefined;
    register: UseFormRegister<TFieldValues>;
}
