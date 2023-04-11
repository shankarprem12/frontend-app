import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactPhoneInput from "react-phone-input-2";
import { Controller, useForm } from "react-hook-form";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import "react-phone-input-2/lib/style.css";

import { SignUpPhoneDiv } from "./style";
import { SPACE_BAR } from "../../../global";
import { auth } from "../../../Lib/firebase";
import { SectionWrapper } from "../../../Style/style";
import backArrow from "../../../Assets/backArrow.svg";
import { SignUpPhoneInputInterface } from "./AuthPhone";
import ButtonCustom from "../../../Components/ButtonCustom";

const defaultValues: SignUpPhoneInputInterface = {
    telNumber: "",
};

export let confirmObj: any;

function SignUpPhone() {
    const navigate = useNavigate();
    const [isRegistered, setIsRegistered] = useState<string>("login");

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<SignUpPhoneInputInterface>({ defaultValues });

    const handleIsRegistered = () => {
        if (isRegistered === "login") setIsRegistered("sign up");
        else if (isRegistered === "sign up") setIsRegistered("login");
    };

    const setUpRecaptcha = (number: any) => {
        const recaptchaVerifier = new RecaptchaVerifier(
            "recaptcha-container",
            {
                size: "invisible",
                callback: () => {
                    reset(defaultValues);
                    navigate("otp");
                },
            },
            auth
        );

        return signInWithPhoneNumber(auth, number, recaptchaVerifier);
    };

    const onSubmit = async (data: SignUpPhoneInputInterface) => {
        const mobileNumber = data.telNumber;
        try {
            const response = await setUpRecaptcha(mobileNumber);
            confirmObj = response;
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <SectionWrapper>
            <SignUpPhoneDiv error={errors.telNumber?.message || ""}>
                <div id="recaptcha-container" />
                <form
                    onSubmit={handleSubmit((data: SignUpPhoneInputInterface) =>
                        onSubmit(data)
                    )}
                >
                    <header>
                        <button type="button" onClick={() => navigate(-1)}>
                            <img src={backArrow} alt="back" />
                            <span>back</span>
                        </button>
                        <h2>
                            Enter your {SPACE_BAR}
                            {isRegistered === "login"
                                ? null
                                : `registered${SPACE_BAR}`}
                            phone number!
                        </h2>
                        <Controller
                            control={control}
                            name="telNumber"
                            render={({ field: { ref, ...field } }) => (
                                <ReactPhoneInput
                                    {...field}
                                    inputProps={{
                                        // autoFocus: true,
                                        ...register("telNumber", {
                                            required:
                                                "* Your number is required !",
                                            validate: (value) =>
                                                /\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/.test(
                                                    value as string
                                                ) ||
                                                "* Please enter valid number !",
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
                            A 4 digit OTP will be sent via SMS to verify your
                            mobile number!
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
                        <p>
                            {isRegistered === "login" ? "Already" : "Don't"}
                            {SPACE_BAR}
                            have an Account?
                            <span onClick={handleIsRegistered}>
                                {SPACE_BAR} {isRegistered}
                            </span>
                        </p>
                    </footer>
                </form>
            </SignUpPhoneDiv>
        </SectionWrapper>
    );
}

export default SignUpPhone;
