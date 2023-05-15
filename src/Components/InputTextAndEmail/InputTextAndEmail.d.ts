export interface InputTextAndEmailInterface {
    id: string;
    type: string;
    label: string;
    errors: any;
    errorMsg: string;
    className?: string;
    textLength?: number;
    placeholder?: string;
    register: UseFormRegister<TFieldValues>;
}
