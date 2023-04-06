import { Controller, useForm } from "react-hook-form";
import ReactPhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { SignUpPhoneSection } from "./style";
import { SignUpPhoneInputType } from "./SignUpPhone";
import { SectionWrapper } from "../../../Style/style";
import backArrow from "../../../Assets/backArrow.svg";
import ButtonCustom from "../../../Components/ButtonCustom";

const defaultValues: SignUpPhoneInputType = {
    telNumber: "",
};

function SignUpPhone() {
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<SignUpPhoneInputType>({ defaultValues });

    const onSubmit = (data: SignUpPhoneInputType) => {
        console.log("data", data);
        reset(defaultValues);
    };

    return (
        <SectionWrapper>
            <SignUpPhoneSection error={errors.telNumber?.message || ""}>
                <form
                    onSubmit={handleSubmit((data: SignUpPhoneInputType) =>
                        onSubmit(data)
                    )}
                >
                    <header>
                        <button type="button">
                            <img src={backArrow} alt="back" />
                            <span>back</span>
                        </button>
                        <h2>Enter your phone number!</h2>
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
                            Already have an Account? <a href="#">Login</a>
                        </p>
                    </footer>
                </form>
            </SignUpPhoneSection>
        </SectionWrapper>
    );
}

export default SignUpPhone;
