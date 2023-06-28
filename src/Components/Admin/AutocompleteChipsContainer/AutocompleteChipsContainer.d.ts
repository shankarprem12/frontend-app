export interface TagProps extends ReturnType<AutocompleteGetTagProps> {
    label: string;
}
export interface AutocompleteChipsContainerInterface {
    label: string;
    errorMsg: string;
    registerWith: string;
    listArray: any[];
    isRequired: boolean;
    defaultValues: any[];
    storeArrayInRedux: any;
    error:
        | string
        | FieldError
        | Merge<FieldError, FieldErrorsImpl<any>>
        | undefined;
    trigger: UseFormTrigger<TFieldValues>;
    control: Control<TFieldValues, TContext>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
