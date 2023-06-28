export interface InputTypeSelectInterface {
    label: string;
    array: any[];
    // errorMsg: string;
    registerWith: string;
    value: string;
    // error:
    //     | string
    //     | FieldError
    //     | Merge<FieldError, FieldErrorsImpl<any>>
    //     | undefined;
    register: UseFormRegister<TFieldValues>;
}
