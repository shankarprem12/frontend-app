export interface AdminInputTypeFileInterface {
    id: string;
    urls: string[];
    registerWith: string;
    errorMsg: string;
    isError:
        | string
        | undefined
        | FieldError
        | Merge<FieldError, FieldErrorsImpl<any>>;
    trigger: UseFormTrigger<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
