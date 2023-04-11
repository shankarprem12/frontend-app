import OtpInput from "react-otp-input";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { SignUpOtpDiv } from "./style";
import { CountDownPropsInterface } from "./AuthOtp";
import { SelectorInterface } from "../../../global";
import { SectionWrapper } from "../../../Style/style";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";

function SignUpOtp() {
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const user = selector.authSlice.welcomeUser;
    // console.log(selector);

    const [otp, setOtp] = useState<string>("");
    const [error, setError] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    const handleOnChange = (inputValue: string) => {
        setOtp(inputValue);
        inputValue.length === 4
            ? user === "player"
                ? navigate("/player-registration")
                : navigate("/coach-registration")
            : null;
    };

    return (
        <SectionWrapper>
            <SignUpOtpDiv>
                <h2>OTP Verification</h2>
                <p>Enter the OTP you received to</p>
                <p>+91 98251 XXXXX</p>
                <OtpInput
                    value={otp}
                    numInputs={4}
                    onChange={handleOnChange}
                    inputType="number"
                    inputStyle={{
                        border: "1px solid transparent",
                        outline: error
                            ? "1px solid red"
                            : "1px solid var(--color-input-border)",
                        width: "100%",
                        padding: "20px",
                        marginBottom: "1rem",
                    }}
                    containerStyle={error ? "" : "otp-input-class-container"}
                    renderSeparator={<span>&nbsp;&nbsp;&nbsp;</span>}
                    renderInput={(props) => <input {...props} />}
                />
                <a
                    href={enableResendOtpBtn ? "#" : "javascript:void(0)"}
                    style={{
                        color: enableResendOtpBtn
                            ? "var(--color-primary)"
                            : "var(--color-input-border)",
                        cursor: enableResendOtpBtn ? "pointer" : "not-allowed",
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
            </SignUpOtpDiv>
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
    const [seconds, setSeconds] = useState<number>(59);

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
