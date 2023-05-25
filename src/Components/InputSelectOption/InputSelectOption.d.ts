export interface SelectOptionInterface {
    label: string;
    errors: string;
    errorMsg: string;
    isRequired?: boolean;
    registerWith: string;
    array: SelectOptionChipsInterface[];
    register: UseFormRegister<TFieldValues>;
}

export interface StyledSelectDevInterface {
    error: string;
}
