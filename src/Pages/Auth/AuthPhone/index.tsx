import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import RPI from "react-phone-input-2";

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
import Loader from "../../../Components/Loader";
import { SignUpPhoneInputInterface } from "./AuthPhone";
import ButtonCustom from "../../../Components/ButtonCustom";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../../Lib/firebase";
import { SelectorInterface } from "../../..";

const defaultValues: SignUpPhoneInputInterface = {
    telNumber: "",
};

export let confirmObj: any;

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const ReactPhoneInput = RPI.default ? RPI.default : RPI;

function SignUpPhone() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const selector = useSelector((store: SelectorInterface) => store);

    const isUserRegistered = selector.authSlice.isUserRegistered;

    const handleIsRegistered = () => {
        if (!isUserRegistered) {
            dispatch(storeIsUserRegistered(true));
        } else {
            dispatch(storeIsUserRegistered(false));
            navigate(Paths.WELCOME);
        }
    };

    console.log(isUserRegistered);

    const onSubmit = async (data: SignUpPhoneInputInterface) => {
        setIsLoading(true);
        try {
            const response = await setUpRecaptcha(
                "recaptcha-container",
                data.telNumber
            );
            // window.recaptchaVerifier = new RecaptchaVerifier(
            //     "recaptcha-container",
            //     { size: "invisible" },
            //     auth
            // )
            //     .verify()
            //     .then((res: any) => console.log("useEffect : ", res));
            // const response = await signInWithPhoneNumber(
            //     auth,
            //     data.telNumber,
            //     window.recaptchaVerifier
            // );
            confirmObj = response;
            if (response.verificationId) {
                dispatch(storeUserMobileNo(data.telNumber));
                openSnackbarFunction(
                    dispatch,
                    "OTP sent to your device",
                    "info"
                );
                reset(defaultValues);
                setIsLoading(false);
                grecaptcha.reset();
                navigate(Paths.OTP, { replace: true });
            }
        } catch (error: any) {
            console.log(error.code);
            if (error.code === "auth/quota-exceeded") {
                openSnackbarFunction(
                    dispatch,
                    String("auth/quota-exceeded, Please try after some time."),
                    "error"
                );
            } else {
                openSnackbarFunction(dispatch, String(error), "error");
            }
            navigate(Paths.WELCOME);

            // BELOW CODE TO BE REPLACED
            // navigate(Paths.OTP, { replace: true });
            // dispatch(storeUserMobileNo(data.telNumber));
        }
    };

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<SignUpPhoneInputInterface>({ defaultValues });

    return (
        <>
            <div id="recaptcha-container" />
            {isLoading ? (
                <Loader />
            ) : (
                <SectionWrapper>
                    <SignUpPhoneDiv error={errors.telNumber?.message || ""}>
                        <form
                            onSubmit={handleSubmit(
                                (data: SignUpPhoneInputInterface) =>
                                    onSubmit(data)
                            )}
                        >
                            <header>
                                <h2>Enter your phone number!</h2>
                                <Controller
                                    control={control}
                                    name="telNumber"
                                    render={({ field: { ref, ...field } }) => (
                                        <ReactPhoneInput
                                            {...field}
                                            inputProps={{
                                                ...register("telNumber", {
                                                    required:
                                                        "* Please enter your mobile number !",
                                                    validate: (value) =>
                                                        /\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d$/.test(
                                                            value as string
                                                        ) ||
                                                        "* Mobile number must have 10 digits !",
                                                }),
                                            }}
                                            placeholder="Enter your number"
                                            country={"in"}
                                            onlyCountries={["in"]}
                                            countryCodeEditable={false}
                                        />
                                    )}
                                />
                                <p className="invalid_form_error">
                                    {errors.telNumber?.message}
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
                                        Dont have an Account?
                                        <span onClick={handleIsRegistered}>
                                            {SPACE_BAR}sign up
                                        </span>
                                    </p>
                                ) : (
                                    <p className="have_an_account">
                                        Already have an Account?
                                        <span onClick={handleIsRegistered}>
                                            {SPACE_BAR}Login
                                        </span>
                                    </p>
                                )}
                                <p>
                                    By clicking on Activate Now, you are
                                    agreeing to our {SPACE_BAR}
                                    <a href="#">Terms & Conditions</a>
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
