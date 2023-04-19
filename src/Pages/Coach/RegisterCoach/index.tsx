import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import { SelectorInterface } from "../../..";
import { SectionWrapper } from "../../../Style/style";
import { RegisterCoachInterface } from "./RegisterCoach";
import { RegisterUserForm } from "../../Registration/style";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";
import { useUserSignUpAndLoginMutation } from "../../../Redux/Api/api";

import Loader from "../../../Components/Loader";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../Components/InputSelectOption";

const defaultValues: RegisterCoachInterface = {
    coachDob: "",
    coachCity: "",
    coachEmail: "",
    coachGender: "",
    coachLocation: "",
    coachFullName: "",
    coachSportsExpertise: "",
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function RegisterCoach({ userFormSubmit }: UserFormSubmitPropInterface) {
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterCoachInterface>({ defaultValues });

    const onSubmit = async (data: RegisterCoachInterface, e: any) => {
        e.stopPropagation();
        userFormSubmit({
            role: "coach",
            reset,
            defaultValues,
            userSignUpAndLogin,
        });
        // console.log(data);
    };

    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
                <SectionWrapper>
                    <RegisterUserForm
                        onSubmit={handleSubmit(
                            (data: RegisterCoachInterface, e) =>
                                onSubmit(data, e)
                        )}
                    >
                        <h2>Coach Registration Form</h2>
                        {/****** NAME, DOB ******/}
                        <InputTextAndEmail
                            register={register}
                            errors={errors.coachFullName?.message || ""}
                            label="Full Name"
                            id="coachFullName"
                            errorMsg="* Please enter your name"
                            type="text"
                        />
                        <InputTextAndEmail
                            register={register}
                            errors={errors.coachDob?.message || ""}
                            label="DOB"
                            id="coachDob"
                            errorMsg="* Please enter your DOB"
                            type="text"
                            placeholder="DD/MM/YYYY"
                        />
                        {/****** NAME, DOB ENDS ******/}

                        {/****** GENDER ******/}
                        <label className="label_for_input" htmlFor="idProof">
                            Gender
                        </label>
                        <div className="player_form_radio id_proof_radio">
                            <InputRadio
                                register={register}
                                label="Male"
                                id="coachMale"
                                registerWith="coachGender"
                                errorMsg="* Please select your gender"
                            />
                            <InputRadio
                                register={register}
                                label="Female"
                                id="coachFemale"
                                registerWith="coachGender"
                                errorMsg="* Please select your gender"
                            />
                        </div>
                        {errors.coachGender?.message ? (
                            <p className="invalid_form_error">
                                {errors.coachGender?.message}
                            </p>
                        ) : null}
                        {/****** GENDER ENDS ******/}

                        {/****** E-MAIL ******/}
                        <InputTextAndEmail
                            register={register}
                            errors={errors.coachEmail?.message || ""}
                            label="Email"
                            id="coachEmail"
                            errorMsg="* Please enter your Email"
                            type="email"
                        />
                        {/****** E-MAIL ENDS ******/}

                        {/****** SPORTS EXPERTISE ******/}
                        <InputSelectOption
                            label="Sports Expertise"
                            register={register}
                            registerWith="coachSportsExpertise"
                            errorMsg="* Please select your sport"
                            array={sportsArray}
                            errors={errors.coachSportsExpertise?.message || ""}
                        />
                        {/****** SPORTS EXPERTISE ENDS ******/}

                        {/****** CITY ******/}
                        <InputSelectOption
                            label="City"
                            register={register}
                            registerWith="coachCity"
                            errorMsg="* Please select your city"
                            array={sportsArray}
                            errors={errors.coachCity?.message || ""}
                        />
                        {/****** CITY ENDS ******/}

                        {/****** LOCATION ******/}
                        <InputSelectOption
                            label="Location"
                            register={register}
                            registerWith="coachLocation"
                            errorMsg="* Please select your location"
                            array={sportsArray}
                            errors={errors.coachLocation?.message || ""}
                        />
                        {/****** LOCATION ENDS ******/}

                        <ButtonCustom
                            type="submit"
                            name="continue"
                            padding="8px"
                            disabled={false}
                            applyWidth={false}
                            fontSize="14px"
                        />
                    </RegisterUserForm>
                </SectionWrapper>
            )}
        </>
    );
}
export default RegisterCoach;
