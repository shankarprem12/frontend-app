import OtpInput from "react-otp-input";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { SignUpOtpDiv } from "./style";
import { confirmObj } from "../AuthPhone";
import { CountDownPropsInterface } from "./AuthOtp";
import { SelectorInterface } from "../../../global";
import { SectionWrapper } from "../../../Style/style";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";

function SignUpOtp() {
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const navigateUser = selector.authSlice.welcomeUser;

    const [otp, setOtp] = useState<string>("");
    const [error, setError] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    const handleOnChange = async (inputValue: string) => {
        setOtp(inputValue);
        if (inputValue.length === 6) {
            try {
                const request = await confirmObj.confirm(inputValue);
                const token = request.user.accessToken;
                if (token) {
                    navigateUser === "player"
                        ? navigate("/player-registration")
                        : navigate("/coach-registration");
                }
            } catch (error) {
                console.log(error);
            }
        }
    };

    return (
        <SectionWrapper>
            <SignUpOtpDiv>
                <h2>OTP Verification</h2>
                <p>Enter the OTP you received to</p>
                <p>+91 98251 XXXXX</p>
                <OtpInput
                    value={otp}
                    numInputs={6}
                    onChange={handleOnChange}
                    inputType="number"
                    inputStyle={{
                        border: "1px solid transparent",
                        outline: error
                            ? "1px solid red"
                            : "1px solid var(--color-input-border)",
                        marginBottom: "1rem",
                        width: "3em",
                        height: "3em",
                        fontSize: "1.1rem",
                    }}
                    containerStyle={error ? "" : "otp-input-class-container"}
                    renderSeparator={<span>&nbsp;&nbsp;&nbsp;</span>}
                    renderInput={(props) => <input {...props} />}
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
