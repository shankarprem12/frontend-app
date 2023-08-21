import { FormEvent, useState } from "react";
import RPI from "react-phone-input-2";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import "react-phone-input-2/lib/style.css";
import { SignUpPhoneDiv } from "./style";
import { SectionWrapper } from "../../../Style/style";
import {
    SPACE_BAR,
    openSnackbarFunction,
    setUpRecaptcha,
} from "../../../global";
import {
    storeUserMobileNo,
    storeIsUserRegistered,
} from "../../../Redux/Slices/AuthSlice";
import Paths from "../../../utils/Paths";
import { SelectorInterface } from "../../..";
import Loader from "../../../Components/Loader";
import ButtonCustom from "../../../Components/ButtonCustom";

export let confirmObj: any;

const ReactPhoneInput = (RPI as any).default ? (RPI as any).default : RPI;

function SignUpPhone({ setIsNumberEntered }: any) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [errorState, setErrorState] = useState<boolean>(false);
    const [errorStateSecond, setErrorStateSecond] = useState<boolean>(false);

    const isUserRegistered = selector.authSlice.isUserRegistered;

    const handleIsRegistered = () => {
        if (!isUserRegistered) {
            dispatch(storeIsUserRegistered(true));
        } else {
            dispatch(storeIsUserRegistered(false));
            navigate(Paths.WELCOME);
        }
    };

    const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (phoneNumber.length < 12) {
            setErrorState(true);
            return;
        }
        setIsLoading(true);
        const number = `+${phoneNumber.substring(
            0,
            2
        )}${SPACE_BAR}${phoneNumber.substring(2, 7)}-${phoneNumber.substring(
            7,
            12
        )}`;

        try {
            const response = await setUpRecaptcha(
                "recaptcha-container",
                number
            );
            confirmObj = response;
            if (response?.verificationId) {
                dispatch(storeUserMobileNo(number));
                openSnackbarFunction(
                    dispatch,
                    "OTP has been sent to your device",
                    "info"
                );
                setErrorState(false);
                setIsLoading(false);
                grecaptcha?.reset();
                setIsNumberEntered(true);
            }
        } catch (error: any) {
            console.log(error?.code);
            if (error?.code === "auth/quota-exceeded") {
                openSnackbarFunction(
                    dispatch,
                    String("auth/quota-exceeded, Please try after some time."),
                    "error"
                );
            } else if (error?.code === "auth/too-many-requests") {
                openSnackbarFunction(dispatch, "Too many attempts", "error");
            } else {
                openSnackbarFunction(dispatch, String(error), "error");
            }
            setIsNumberEntered(false);
            navigate(Paths.WELCOME);
        }
    };

    const handlePhoneNoChange = (phoneNumber: string) => {
        const len = phoneNumber.length;
        if (errorState && len < 12) {
            setErrorStateSecond(false);
        } else if (len === 12) {
            setErrorStateSecond(true);
        } else if (errorStateSecond && len < 12) {
            setErrorStateSecond(false);
        }
        setPhoneNumber(phoneNumber);
    };

    return (
        <>
            <div id="recaptcha-container" />
            {isLoading ? (
                <Loader />
            ) : (
                <SectionWrapper>
                    <SignUpPhoneDiv
                        error={errorState && !errorStateSecond ? "string" : ""}
                    >
                        <h1>{isUserRegistered ? "Login" : "Sign Up"}</h1>
                        <form onSubmit={handleFormSubmit}>
                            <header>
                                <h2>
                                    Enter your
                                    {isUserRegistered ? " registered" : null}
                                    {SPACE_BAR}
                                    phone number!
                                </h2>

                                <ReactPhoneInput
                                    placeholder="Enter your number"
                                    country={"in"}
                                    onlyCountries={["in"]}
                                    value={phoneNumber}
                                    autoFocus={true}
                                    onChange={(phoneNumber: string) =>
                                        handlePhoneNoChange(phoneNumber)
                                    }
                                    onKeyDown={(e: any) => {
                                        if (e.keyCode === 13) {
                                            handleFormSubmit(e);
                                        }
                                    }}
                                    countryCodeEditable={false}
                                />
                                <p className="invalid_form_error">
                                    {errorState && !errorStateSecond
                                        ? "* Please enter a valid number"
                                        : null}
                                </p>
                                <p>
                                    A 6 digit OTP will be sent via SMS to verify
                                    your mobile number!
                                </p>
                            </header>

                            <footer>
                                <ButtonCustom
                                    type="submit"
                                    name="continue"
                                    padding="8px"
                                    disabled={false}
                                    applyWidth={false}
                                    fontSize="14px"
                                />
                                {isUserRegistered ? (
                                    <p>
                                        Dont have an Account?{SPACE_BAR}
                                        <span onClick={handleIsRegistered}>
                                            sign up
                                        </span>
                                    </p>
                                ) : (
                                    <p>
                                        Already have an Account?{" "}
                                        <span onClick={handleIsRegistered}>
                                            Login
                                        </span>
                                    </p>
                                )}
                                <p>
                                    By clicking on Continue, you are agreeing to
                                    our {SPACE_BAR}
                                    <Link to={Paths.TERMS_OF_SERVICES}>
                                        Terms & Conditions
                                    </Link>
                                    <span> and </span>
                                    <Link to={Paths.PRIVACY_POLICY}>
                                        Privacy Policy.
                                    </Link>
                                </p>
                            </footer>
                        </form>
                    </SignUpPhoneDiv>
                </SectionWrapper>
            )}
        </>
    );
}

export default SignUpPhone;
