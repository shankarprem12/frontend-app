import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import OTPInput from "react-otp-input";

import Urls from "../../../utils/Urls";
import { SignUpOtpDiv } from "./style";
import Paths from "../../../utils/Paths";
import { SelectorInterface } from "../../..";
import Loader from "../../../Components/Loader";
import { SectionWrapper } from "../../../Style/style";
import {
    setUpRecaptcha,
    openSnackbarFunction,
    setUserAuthDetailsInLocalStorage,
} from "../../../global";
import {
    storeUserType,
    storeUserAccessToken,
    storeUserFirebaseToken,
} from "../../../Redux/Slices/AuthSlice";
import { confirmObj } from "../AuthPhone";
import { CountDownPropsInterface } from "./AuthOtp";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";
import {
    useUserSignUpAndLoginMutation,
    useCheckIsUserRegisteredMutation,
} from "../../../Redux/Api/api";

const inputOtpLength = 6;
const recaptchaResendContainerId = [
    "recaptcha-container-resend-1",
    "recaptcha-container-resend-2",
    "recaptcha-container-resend-3",
    "recaptcha-container-resend-4",
    "recaptcha-container-resend-5",
    "recaptcha-container-resend-6",
];

function SignUpOtp({ setIsNumberEntered }: any) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [userSignUpAndLogin] = useUserSignUpAndLoginMutation();
    const [checkIsUserRegisteredInBackend] = useCheckIsUserRegisteredMutation();

    const [otp, setOtp] = useState<string>("");
    const [index, setIndex] = useState<number>(0);
    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(60);
    const [otpError, setOtpError] = useState<boolean>(false);
    const [wrongOtpCount, setWrongOtpCount] = useState<number>(2);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [enableResendOtpBtn, setEnableResendOtpBtn] =
        useState<boolean>(false);

    const userMobileNo = selector.authSlice.userMobileNo;
    const isUserLoggingIn = selector.authSlice.isUserRegistered;

    const handleOnChange = async (inputOtp: string) => {
        setOtp(inputOtp);
        if (inputOtp.length === inputOtpLength) {
            setIsSubmitting(true);
            setOtpError(false);
            try {
                const request = await confirmObj?.confirm(inputOtp);
                const firebaseToken = request?.user?.accessToken;
                if (firebaseToken) {
                    // WHILE SIGNING-UP, 'isUserRegistered || isUserLoggingIn' IS FALSE
                    if (!isUserLoggingIn) {
                        const response: any =
                            await checkIsUserRegisteredInBackend({
                                url: "users/isRegistered",
                                headers: {
                                    Authorization: `Bearer ${firebaseToken}`,
                                },
                            }).unwrap();
                        if (response?.data?.isRegistered) {
                            navigate(Paths.WELCOME, { replace: true });
                            openSnackbarFunction(
                                dispatch,
                                "This number has already been registered. Please try logging in.",
                                "error"
                            );
                        } else {
                            dispatch(storeUserFirebaseToken(firebaseToken));
                            navigate(Paths.REGISTRATION, { replace: true });
                            openSnackbarFunction(
                                dispatch,
                                "The OTP has been verified successfully",
                                "success"
                            );
                        }
                        setIsSubmitting(false);
                        setOtpError(false);
                        setIsNumberEntered(false);
                    } else {
                        // WHILE LOGGING-IN, 'isUserRegistered || isUserLoggingIn' IS TRUE
                        const reqObject = {
                            url: Urls.AUTH,
                            body: { isSignup: false },
                            headers: {
                                Authorization: `Bearer ${firebaseToken}`,
                            },
                        };
                        try {
                            const response: any = await userSignUpAndLogin(
                                reqObject
                            ).unwrap();
                            if (response?.data?.accessToken) {
                                setUserAuthDetailsInLocalStorage(
                                    "userRefreshToken",
                                    response?.data?.refreshToken
                                );
                                dispatch(
                                    storeUserAccessToken(
                                        response?.data?.accessToken
                                    )
                                );
                                dispatch(storeUserType(response?.data?.role));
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
                            if (error?.status === 400) {
                                openSnackbarFunction(
                                    dispatch,
                                    error?.data?.message.concat(
                                        ", Please try Signing up"
                                    ),
                                    "error"
                                );
                            } else if (error?.status === 422) {
                                openSnackbarFunction(
                                    dispatch,
                                    error?.data?.message,
                                    "error"
                                );
                            } else {
                                openSnackbarFunction(
                                    dispatch,
                                    String(error?.status),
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
                if (error?.code === "auth/invalid-verification-code") {
                    openSnackbarFunction(
                        dispatch,
                        `The OTP entered is incorrect,
                        ${wrongOtpCount} ${
                            wrongOtpCount === 1 ? "attempt" : "attempts"
                        } remaining`,
                        "error"
                    );
                    setWrongOtpCount((prev) => prev - 1);
                } else if (error?.code === "auth/invalid-app-credential") {
                    openSnackbarFunction(
                        dispatch,
                        "Something went wrong, Please try again",
                        "error"
                    );
                    navigate(Paths.WELCOME);
                } else if (error?.code === "auth/code-expired") {
                    openSnackbarFunction(
                        dispatch,
                        "Too many Incorrect Attempts, please try again",
                        "error"
                    );
                    isUserLoggingIn
                        ? setIsNumberEntered(false)
                        : navigate(Paths.WELCOME);
                } else {
                    openSnackbarFunction(dispatch, String(error), "error");
                }
                setOtpError(true);
                setIsSubmitting(false);
            }
        }
    };

    const handleReSendOtp = async () => {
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
                setMinutes(0);
                setSeconds(60);
                openSnackbarFunction(dispatch, "The OTP was resent", "info");
                grecaptcha?.reset();
                setIsSubmitting(false);
            }
        } catch (error: any) {
            console.log(error);
            if (error?.code === "auth/too-many-requests") {
                openSnackbarFunction(dispatch, "Too many attempts", "error");
            } else {
                openSnackbarFunction(dispatch, String(error), "error");
            }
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
                    <p>{userMobileNo?.split("-")[0]}-XXXXX</p>

                    <OTPInput
                        value={otp}
                        onChange={handleOnChange}
                        numInputs={6}
                        inputType="number"
                        shouldAutoFocus={true}
                        inputStyle={{
                            border: otpError
                                ? "1px solid red"
                                : "1px solid var(--color-input-border)",
                            marginBottom: "1rem",
                            width: "md:w-[3em] w-[2em]",
                            height: "3em",
                            fontSize: "1.1rem",
                            background: isSubmitting ? "transparent" : "",
                            cursor: isSubmitting ? "not-allowed" : "",
                        }}
                        containerStyle={
                            otpError ? "" : "otp-input-class-container"
                        }
                        renderInput={(props) => (
                            <input
                                {...props}
                                type="tel"
                                disabled={isSubmitting}
                            />
                        )}
                    />

                    {otpError ? (
                        <p className="invalid_form_error">
                            * Please enter valid OTP <br />
                            {/* <span>
                                [ {wrongOtpCount}{" "}
                                {wrongOtpCount === 1 ? "attempt" : "attempts"}{" "}
                                remaining ]
                            </span> */}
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
                    setSeconds(60);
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
