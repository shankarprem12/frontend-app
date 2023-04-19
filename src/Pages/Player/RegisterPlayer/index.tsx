import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import { SelectorInterface } from "../../..";
import { SectionWrapper } from "../../../Style/style";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import { RegisterUserForm } from "../../Registration/style";
import { useUserSignUpAndLoginMutation } from "../../../Redux/Api/api";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";

import Loader from "../../../Components/Loader";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../Components/InputSelectOption";

const defaultValues: RegisterPlayerInterface = {
    playerFullName: "",
    playerDob: "",
    playerEmail: "",
    playerGender: "",
    playerPreferredSports: "",
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function RegisterPlayer({ userFormSubmit }: UserFormSubmitPropInterface) {
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const onSubmit = async (data: RegisterPlayerInterface, e: any) => {
        e.stopPropagation();
        userFormSubmit({
            role: "player",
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
                            (data: RegisterPlayerInterface, e) =>
                                onSubmit(data, e)
                        )}
                    >
                        <h2>Player Registration Form</h2>
                        {/****** NAME, DOB ******/}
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
                        {/****** NAME, DOB ENDS ******/}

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

                        {/****** E-MAIL ******/}
                        <InputTextAndEmail
                            register={register}
                            errors={errors.playerEmail?.message || ""}
                            label="Email"
                            id="playerEmail"
                            errorMsg="* Please enter your email"
                            type="email"
                        />
                        {/****** E-MAIL ENDS ******/}

                        {/****** PREFERRED SPORTS ******/}
                        <InputSelectOption
                            label="Preferred Sports"
                            register={register}
                            registerWith="playerPreferredSports"
                            errorMsg="* This field is required"
                            array={sportsArray}
                            errors={errors.playerPreferredSports?.message || ""}
                        />
                        {/****** PREFERRED SPORTS ENDS ******/}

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
export default RegisterPlayer;
