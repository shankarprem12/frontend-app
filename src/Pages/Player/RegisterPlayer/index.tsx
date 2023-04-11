import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import { useNavigate } from "react-router-dom";

const defaultValues: RegisterPlayerInterface = {
    playerFullName: "",
    playerDob: "",
    playerEmail: "",
    playerGender: "",
};

function RegisterPlayer() {
    const {
        register,
        handleSubmit,
        reset,
        formState,
        formState: { errors, isSubmitSuccessful },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const navigate = useNavigate();

    const onSubmit = async (data: RegisterPlayerInterface) => {
        console.log("data", data);
        navigate("/player-profile");
    };

    useEffect(() => {
        if (isSubmitSuccessful) reset(defaultValues);
    }, [isSubmitSuccessful, formState]);

    return (
        <SectionWrapper>
            <RegisterPlayerForm
                onSubmit={handleSubmit((data: RegisterPlayerInterface) =>
                    onSubmit(data)
                )}
            >
                <h2>Player Registration Form</h2>
                {/****** NAME ******/}
                <InputTextAndEmail
                    register={register}
                    errors={errors.playerFullName?.message || ""}
                    label="Full Name"
                    id="playerFullName"
                    errorMsg="* Please enter your name"
                    type="text"
                />
                <InputTextAndEmail
                    register={register}
                    errors={errors.playerDob?.message || ""}
                    label="DOB"
                    id="playerDob"
                    errorMsg="* Please enter your DOB"
                    type="text"
                    placeholder="DD/MM/YYYY"
                />
                {/****** NAME ENDS ******/}

                {/****** GENDER ******/}
                <label className="label_for_input" htmlFor="idProof">
                    Gender
                </label>
                <div className="player_form_radio id_proof_radio">
                    <InputRadio
                        register={register}
                        label="Male"
                        id="playerMale"
                        registerWith="playerGender"
                        errorMsg="* Please select your gender"
                    />
                    <InputRadio
                        register={register}
                        label="Female"
                        id="playerFemale"
                        registerWith="playerGender"
                        errorMsg="* Please select your gender"
                    />
                </div>
                {errors.playerGender?.message ? (
                    <p className="invalid_form_error">
                        {errors.playerGender?.message}
                    </p>
                ) : null}
                {/****** GENDER ENDS ******/}

                {/****** E-MAIL ENDS ******/}
                <InputTextAndEmail
                    register={register}
                    errors={errors.playerEmail?.message || ""}
                    label="Email"
                    id="playerEmail"
                    errorMsg="* Please enter your email"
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
export default RegisterPlayer;
