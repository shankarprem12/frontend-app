import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../Components/InputSelectOption";
import { storeIsRegistered } from "../../../Redux/Slices/AuthSlice";

const defaultValues: RegisterPlayerInterface = {
    playerFullName: "",
    playerDob: "",
    playerEmail: "",
    playerGender: "",
    playerPreferredSports: "",
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function RegisterPlayer() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const onSubmit = async (data: RegisterPlayerInterface) => {
        console.log("data", data);
        reset(defaultValues);
        dispatch(storeIsRegistered(true));
        navigate("/profile", { replace: true });
    };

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
            </RegisterPlayerForm>
        </SectionWrapper>
    );
}
export default RegisterPlayer;
