import { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import OtpInput from "react-otp-input";

import { SignUpOtpDiv } from "./style";
import { confirmObj } from "../AuthPhone";
import { CountDownPropsInterface } from "./AuthOtp";
import { SectionWrapper } from "../../../Style/style";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";

function SignUpOtp() {
    const navigate = useNavigate();
    const selector = useSelector((store: any) => store);

    const userType = localStorage.getItem("userType");
    const userToken = selector.authSlice?.userToken;

    const [otp, setOtp] = useState<string>("");
    const [otpError, setOtpError] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    useLayoutEffect(() => {
        if (userType && userToken) navigate("/");
        history.forward();
    }, []);

    useEffect(() => {
        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, []);

    const handleBeforeUnload = (e: any) => {
        e.preventDefault();
        const message =
            "Are you sure you want to leave? All provided data will be lost.";
        e.returnValue = message;
        return message;
    };

    const handleOnChange = async (inputValue: string) => {
        setOtp(inputValue);
        if (inputValue.length === 6) {
            setIsSubmitting(true);
            setOtpError(false);

            // if (userToken) {
            //     userType === "player"
            //         ? navigate("/player-profile")
            //         : navigate("/coach-profile");
            // } else {
            try {
                const request = await confirmObj.confirm(inputValue);
                const token = request.user.accessToken;
                if (token) {
                    setIsSubmitting(false);
                    setOtpError(false);
                    localStorage.setItem("authToken", "token");
                    userType === "player"
                        ? navigate("/player-registration")
                        : navigate("/coach-registration");
                }
            } catch (error) {
                setOtpError(true);
                setIsSubmitting(false);
            }
            // }
        }
    };

    return (
        <SectionWrapper>
            <SignUpOtpDiv>
                <h2>OTP Verification</h2>
                {otpError ? (
                    <p className="invalid_form_error">
                        The entered OTP is Incorrect
                    </p>
                ) : (
                    <>
                        <p>Enter the OTP you received to</p>
                        <p>+91 98251 XXXXX</p>
                    </>
                )}
                <OtpInput
                    value={otp}
                    numInputs={6}
                    onChange={handleOnChange}
                    inputType="number"
                    inputStyle={{
                        border: "1px solid transparent",
                        outline: otpError
                            ? "1px solid red"
                            : "1px solid var(--color-input-border)",
                        marginBottom: "1rem",
                        width: "3em",
                        height: "3em",
                        fontSize: "1.1rem",
                    }}
                    containerStyle={otpError ? "" : "otp-input-class-container"}
                    renderSeparator={<span>&nbsp;&nbsp;&nbsp;</span>}
                    renderInput={(props) => (
                        <input {...props} disabled={isSubmitting} />
                    )}
                />
                <a
                    href={enableResendOtpBtn ? "#" : ""}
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
    const [seconds, setSeconds] = useState<number>(45);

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
