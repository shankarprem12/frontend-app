export interface AdminInputTypeWithTextAndEmail {
    type: string;
    control: any;
    label: string;
    isError: boolean;
    helperText: string | undefined;
    fullWidth?: boolean;
    registerWith: string;
    watch?: any;
    register: UseFormRegister<TFieldValues>;
}
