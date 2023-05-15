export interface DropDownPropsInterface {
    label: string;
    errorMsg: string;
    onClickFunc: any;
    registerWith: string;
    dropdownOptions: any[];
    errors: FieldErrors<TFieldValues>;
    trigger: UseFormTrigger<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
