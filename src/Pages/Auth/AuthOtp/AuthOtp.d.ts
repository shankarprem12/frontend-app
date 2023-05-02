export interface CountDownPropsInterface {
    seconds: number;
    minutes: number;
    isSubmitting: boolean;
    enableResendOtpBtn: boolean;
    setMinutes: (value: any) => void;
    setSeconds: (value: any) => void;
    setEnableResendOtpBtn: (value: boolean) => void;
}
