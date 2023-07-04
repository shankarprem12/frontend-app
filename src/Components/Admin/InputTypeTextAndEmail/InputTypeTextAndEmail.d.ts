export interface AdminInputTypeWithTextAndEmail {
    type: string;
    control: any;
    label: string;
    isError?: boolean;
    width?: string;
    isRequired?: boolean;
    registerWith: string;
    isElementTextArea?: boolean;
    helperText?:
        | string
        | undefined
        | FieldError
        | Merge<FieldError, FieldErrorsImpl<any>>;
    watch?: UseFormWatch<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
}
