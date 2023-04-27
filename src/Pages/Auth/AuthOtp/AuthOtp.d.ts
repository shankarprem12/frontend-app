export interface CountDownPropsInterface {
    seconds: number;
    minutes: number;
    enableResendOtpBtn: boolean;
    setMinutes: (value: any) => void;
    setSeconds: (value: any) => void;
    setEnableResendOtpBtn: (value: boolean) => void;
}
