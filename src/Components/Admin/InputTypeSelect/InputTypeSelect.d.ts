export interface InputTypeSelectInterface {
    label: string;
    array: any[];
    errorMsg: string;
    registerWith: string;
    error:
        | string
        | FieldError
        | Merge<FieldError, FieldErrorsImpl<any>>
        | undefined;
    register: UseFormRegister<TFieldValues>;
}
