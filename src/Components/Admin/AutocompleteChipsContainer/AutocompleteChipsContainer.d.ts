export interface TagProps extends ReturnType<AutocompleteGetTagProps> {
    label: string;
}
export interface AutocompleteChipsContainerInterface {
    label: string;
    registerWith: string;
    control: Control<TFieldValues, TContext>;
    clearErrors: UseFormClearErrors<TFieldValues>;
}
