export interface SelectOptionInterface {
    label: string;
    errors: string;
    errorMsg: string;
    registerWith: string;
    array: SelectOptionChipsInterface[];
    register:  UseFormRegister<TFieldValues>;
}

export interface StyledSelectDevInterface {
    error: string;
}
