export interface InputFileInterface {
    id: string;
    urls: string[];
    label?: string;
    registerWith: string;
    errorMsg: string | boolean;
    errors: FieldError | undefined;
    trigger: UseFormTrigger<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
