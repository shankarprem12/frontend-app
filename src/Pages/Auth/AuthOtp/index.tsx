import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import OtpInput from "react-otp-input";

import Urls from "../../../utils/Urls";
import { SignUpOtpDiv } from "./style";
import Paths from "../../../utils/Paths";
import { SelectorInterface } from "../../..";
import Loader from "../../../Components/Loader";
import { SectionWrapper } from "../../../Style/style";
import {
    openSnackbarFunction,
    setUpRecaptcha,
    setUserAuthDetailsInLocalStorage,
} from "../../../global";
import {
    storeUserAccessToken,
    storeUserFirebaseToken,
    storeUserType,
} from "../../../Redux/Slices/AuthSlice";
import { confirmObj } from "../AuthPhone";
import { CountDownPropsInterface } from "./AuthOtp";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";
import { useUserSignUpAndLoginMutation } from "../../../Redux/Api/api";

const recaptchaResendContainerId = [
    "recaptcha-container-resend-1",
    "recaptcha-container-resend-2",
    "recaptcha-container-resend-3",
    "recaptcha-container-resend-4",
    "recaptcha-container-resend-5",
];

function SignUpOtp({ setIsNumberEntered }: any) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [userSignUpAndLogin] = useUserSignUpAndLoginMutation();

    const [otp, setOtp] = useState<string>("");
    const [index, setIndex] = useState<number>(0);
    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(45);
    const [otpError, setOtpError] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    const inputOtpLength = 6;
    const userMobileNo = selector.authSlice.userMobileNo;
    const isUserRegistered = selector.authSlice.isUserRegistered;

    const handleOnChange = async (inputOtp: string) => {
        setOtp(inputOtp);
        if (inputOtp.length === inputOtpLength) {
            setIsSubmitting(true);
            setOtpError(false);
            try {
                const request = await confirmObj.confirm(inputOtp);
                const firebaseToken = request.user.accessToken;
                if (firebaseToken) {
                    // console.log("firebaseToken", firebaseToken);

                    // WHILE SIGNING-UP, 'isUserRegistered' IS FALSE
                    if (!isUserRegistered) {
                        dispatch(storeUserFirebaseToken(firebaseToken));
                        setIsSubmitting(false);
                        setOtpError(false);
                        setIsNumberEntered(false);
                        navigate(Paths.REGISTRATION, { replace: true });
                        setTimeout(() => {
                            openSnackbarFunction(
                                dispatch,
                                "OTP varified successfully",
                                "success"
                            );
                        }, 300);
                    } else {
                        // WHILE LOGGING-IN, 'isUserRegistered' IS TRUE
                        const reqObject = {
                            url: Urls.AUTH,
                            body: {
                                firebaseToken: firebaseToken,
                                isSignup: false,
                            },
                        };
                        try {
                            const response: any = await userSignUpAndLogin(
                                reqObject
                            ).unwrap();
                            if (response.data.accessToken) {
                                setUserAuthDetailsInLocalStorage(
                                    "userRefreshToken",
                                    response.data.refreshToken
                                );
                                dispatch(
                                    storeUserAccessToken(
                                        response.data.accessToken
                                    )
                                );
                                // console.log(response.data.accessToken);

                                dispatch(storeUserType(response.data.role));
                                openSnackbarFunction(
                                    dispatch,
                                    "Login successful",
                                    "success"
                                );
                                setIsNumberEntered(false);
                                navigate("/", { replace: true });
                            }
                        } catch (error: any) {
                            console.log(error);
                            if (error.status === 400) {
                                openSnackbarFunction(
                                    dispatch,
                                    error.data.message.concat(
                                        ", Please try Signing up"
                                    ),
                                    "error"
                                );
                            } else if (error.status === 422) {
                                openSnackbarFunction(
                                    dispatch,
                                    error.data.message,
                                    "error"
                                );
                            } else {
                                openSnackbarFunction(
                                    dispatch,
                                    String(error.status),
                                    "error"
                                );
                            }
                            navigate(Paths.WELCOME);
                        }
                        return;
                    }
                }
            } catch (error: any) {
                console.log(error);
                if (error.code === "auth/invalid-verification-code") {
                    openSnackbarFunction(
                        dispatch,
                        "Entered OTP is incorrect",
                        "error"
                    );
                } else if (error.code === "auth/invalid-app-credential") {
                    openSnackbarFunction(
                        dispatch,
                        "Something went wrong, Please try again",
                        "error"
                    );
                    navigate(Paths.WELCOME);
                } else {
                    openSnackbarFunction(dispatch, String(error), "error");
                }
                setOtpError(true);
                setIsSubmitting(false);
            }
        }
    };

    const handleReSendOtp = async () => {
        setMinutes(0);
        setSeconds(45);
        setOtp("");
        setOtpError(false);
        setIsSubmitting(true);
        setIndex((prev) => prev + 1);

        try {
            const response = await setUpRecaptcha(
                recaptchaResendContainerId[index],
                userMobileNo
            );
            if (response?.verificationId) {
                openSnackbarFunction(dispatch, "OTP Resent", "info");
                grecaptcha.reset();
                setIsSubmitting(false);
            }
        } catch (error) {
            console.log(error);
            openSnackbarFunction(dispatch, String(error), "error");
            setIsSubmitting(false);
            navigate(Paths.WELCOME);
        }
    };

    return (
        <>
            {recaptchaResendContainerId.map((id) => (
                <span key={id} id={id} />
            ))}
            <SectionWrapper>
                <SignUpOtpDiv>
                    <h2>OTP Verification</h2>
                    <p>Enter the OTP you received to</p>
                    <p>{userMobileNo.split("-")[0]}-XXXXX</p>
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
                            background: isSubmitting ? "transparent" : "",
                            cursor: isSubmitting ? "not-allowed" : "",
                        }}
                        containerStyle={
                            otpError ? "" : "otp-input-class-container"
                        }
                        renderSeparator={<span>&nbsp;&nbsp;&nbsp;</span>}
                        renderInput={(props) => (
                            <input
                                {...props}
                                type="text"
                                disabled={isSubmitting}
                            />
                        )}
                    />
                    {otpError ? (
                        <p className="invalid_form_error">
                            * Please enter valid OTP
                        </p>
                    ) : null}
                    <button
                        type="button"
                        onClick={handleReSendOtp}
                        style={{
                            color:
                                enableResendOtpBtn && !isSubmitting
                                    ? "var(--color-primary)"
                                    : "var(--color-input-border)",
                            cursor:
                                enableResendOtpBtn && !isSubmitting
                                    ? "pointer"
                                    : "not-allowed",
                        }}
                        disabled={isSubmitting || !enableResendOtpBtn}
                    >
                        <CountDown
                            setEnableResendOtpBtn={setEnableResendOtpBtn}
                            enableResendOtpBtn={enableResendOtpBtn}
                            isSubmitting={isSubmitting}
                            minutes={minutes}
                            setMinutes={setMinutes}
                            seconds={seconds}
                            setSeconds={setSeconds}
                        />
                        <img
                            style={{
                                display:
                                    enableResendOtpBtn && !isSubmitting
                                        ? "block"
                                        : "none",
                            }}
                            src={resendOtpArrow}
                            alt="resend"
                        />
                        {isSubmitting ? <Loader minHeight="15px" /> : null}
                    </button>
                </SignUpOtpDiv>
            </SectionWrapper>
        </>
    );
}

export default SignUpOtp;

// COUNT-DOWN COUNTER COMPONENT FOR RE-SEND OTP
function CountDown({
    setEnableResendOtpBtn,
    enableResendOtpBtn,
    isSubmitting,
    minutes,
    setMinutes,
    seconds,
    setSeconds,
}: CountDownPropsInterface) {
    useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 0) setSeconds((prev: number) => prev - 1);
            if (seconds === 0) {
                if (minutes === 0) clearInterval(interval);
                else {
                    setSeconds(45);
                    setMinutes((prev: number) => prev - 1);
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
            {enableResendOtpBtn && !isSubmitting ? (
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
