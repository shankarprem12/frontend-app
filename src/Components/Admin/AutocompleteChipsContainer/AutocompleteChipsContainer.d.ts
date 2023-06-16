export interface TagProps extends ReturnType<AutocompleteGetTagProps> {
    label: string;
}
export interface AutocompleteChipsContainerInterface {
    label: string;
    registerWith: string;
    listArray: any[];
    control: Control<TFieldValues, TContext>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
