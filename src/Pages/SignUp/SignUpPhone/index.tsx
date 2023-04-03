import { useForm } from "react-hook-form";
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
        formState: { errors },
    } = useForm({ defaultValues });

    const onSubmit = (data: SignUpPhoneInputType) => {
        console.log("data", data);
        reset(defaultValues);
    };

    return (
        <SectionWrapper>
            <SignUpPhoneSection error={errors.telNumber?.message || ""}>
                <form onSubmit={handleSubmit((data) => onSubmit(data))}>
                    <header>
                        <button>
                            <img src={backArrow} alt="back" />
                            <span>back</span>
                        </button>
                        <h2>Enter your phone number!</h2>
                        <input
                            {...register("telNumber", {
                                required: "* Your number is required !",
                                validate: (value) =>
                                    /^([+]\d{2})?\d{10}$/.test(
                                        value as string
                                    ) || "* Please enter valid number !",
                            })}
                            maxLength={10}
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
