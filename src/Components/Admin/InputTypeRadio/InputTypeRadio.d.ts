export interface AdminInputTypeRadioInterface {
    label: string;
    // isError: boolean;
    registerWith: string;
    // helperText:
    //     | string
    //     | undefined
    //     | FieldError
    //     | Merge<FieldError, FieldErrorsImpl<any>>;
    children: JSX.Element[];
    control: Control<TFieldValues, TContext>;
}
