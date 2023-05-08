export interface InputFileInterface {
    id: string;
    label?: string;
    errors: string;
    register: any;
    errorMsg: string | boolean;
    registerWith: string;
}
