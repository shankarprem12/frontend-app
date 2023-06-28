export interface AdminInputTypeFileInterface {
    id: string;
    urls: string[];
    registerWith: string;
    errorMsg?: string;
    isRequired?: boolean;
    // isError:
    //     | string
    //     | undefined
    //     | FieldError
    //     | Merge<FieldError, FieldErrorsImpl<any>>;
    // trigger?: UseFormTrigger<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    // clearErrors?: UseFormClearErrors<TFieldValues>;
}
