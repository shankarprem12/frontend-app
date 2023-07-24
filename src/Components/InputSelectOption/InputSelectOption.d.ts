export interface SelectOptionInterface {
    label: string;
    errorMsg: string;
    isRequired?: boolean;
    registerWith: string;
    errors: FieldError | undefined;
    array: SelectOptionChipsInterface[];
    register: UseFormRegister<TFieldValues>;
}

export interface StyledSelectDevInterface {
    error: string;
}
