import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { RegisterCoachInterface } from "./RegisterCoach";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import { useNavigate } from "react-router-dom";

const defaultValues: RegisterCoachInterface = {
    coachFullName: "",
    coachDob: "",
    coachEmail: "",
    coachGender: "",

    // REMAINING
    coachSportsExpertise: "",
    coachAcademyDetails: "",
    coachLocation: "",
};

function RegisterCoach() {
    const {
        register,
        handleSubmit,
        reset,
        formState,
        formState: { errors, isSubmitSuccessful },
    } = useForm<RegisterCoachInterface>({ defaultValues });

    const navigate = useNavigate();

    const onSubmit = async (data: RegisterCoachInterface) => {
        console.log("data", data);
        navigate("/coach-profile");
    };

    useEffect(() => {
        if (isSubmitSuccessful) reset(defaultValues);
    }, [isSubmitSuccessful, formState]);

    return (
        <SectionWrapper>
            <RegisterPlayerForm
                onSubmit={handleSubmit((data: RegisterCoachInterface) =>
                    onSubmit(data)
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

                <ButtonCustom
                    type="submit"
                    name="continue"
                    padding="8px"
                    disabled={false}
                    applyWidth={false}
                    fontSize="14px"
                />
            </RegisterPlayerForm>
        </SectionWrapper>
    );
}
export default RegisterCoach;
