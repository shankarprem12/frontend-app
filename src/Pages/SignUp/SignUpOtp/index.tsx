import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";

import { SignUpOtpSection } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { CountDownPropsInterface } from "./SignUpOtp";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";

function SignUpOtp() {
    const [otp, setOtp] = useState<string>("");
    const [error, setError] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    return (
        <SectionWrapper>
            <SignUpOtpSection>
                <div>
                    <h2>OTP Verification</h2>
                    <p>Enter the OTP you received to</p>
                    <p>+91 98251 XXXXX</p>
                    <OtpInput
                        value={otp}
                        numInputs={4}
                        onChange={setOtp}
                        inputStyle={{
                            border: "1px solid transparent",
                            outline: error
                                ? "1px solid red"
                                : "1px solid var(--color-input-border)",
                            width: "100%",
                            padding: "20px",
                        }}
                        containerStyle={
                            error ? "" : "otp-input-class-container"
                        }
                        renderSeparator={<span>&nbsp;&nbsp;&nbsp;</span>}
                        renderInput={(props) => <input {...props} />}
                    />
                    <a
                        href={enableResendOtpBtn ? "#" : "javascript:void(0)"}
                        style={{
                            color: enableResendOtpBtn
                                ? "var(--color-primary)"
                                : "var(--color-input-border)",
                            cursor: enableResendOtpBtn
                                ? "pointer"
                                : "not-allowed",
                        }}
                    >
                        <CountDown
                            setEnableResendOtpBtn={setEnableResendOtpBtn}
                            enableResendOtpBtn={enableResendOtpBtn}
                        />
                        <img
                            style={{
                                display: enableResendOtpBtn ? "block" : "none",
                            }}
                            src={resendOtpArrow}
                            alt="resend"
                        />
                    </a>
                </div>
            </SignUpOtpSection>
        </SectionWrapper>
    );
}

export default SignUpOtp;

// COUNT-DOWN COUNTER COMPONENT FOR RE-SEND OTP
function CountDown({
    setEnableResendOtpBtn,
    enableResendOtpBtn,
}: CountDownPropsInterface) {
    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(15);

    useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 0) setSeconds((prev) => prev - 1);
            if (seconds === 0) {
                if (minutes === 0) clearInterval(interval);
                else {
                    setSeconds(59);
                    setMinutes((prev) => prev - 1);
                }
            }
        }, 1000);

        if (seconds > 0 || minutes > 0) setEnableResendOtpBtn(false);
        else setEnableResendOtpBtn(true);

        return () => {
            clearInterval(interval);
            setEnableResendOtpBtn(false);
        };
    }, [seconds]);

    return (
        <>
            {enableResendOtpBtn ? (
                "RESEND OTP"
            ) : (
                <>
                    RESEND OTP IN {minutes < 10 ? `0${minutes}` : minutes}:
                    {seconds < 10 ? `0${seconds}` : seconds}
                </>
            )}
        </>
    );
}
