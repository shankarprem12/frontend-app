export interface InputFileInterface {
    id: string;
    urls: string[];
    label?: string;
    errors: string;
    errorMsg: string | boolean;
    registerWith: string;
    register: UseFormRegister<TFieldValues>;
}
