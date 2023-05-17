export interface InputFileInterface {
    id: string;
    urls: string[];
    label?: string;
    errors: string;
    registerWith: string;
    errorMsg: string | boolean;
    trigger: UseFormTrigger<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
