import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { RegisterCoachInterface } from "./RegisterCoach";

import Loader from "../../../Components/Loader";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../Components/InputSelectOption";
import {
    storeAuthToken,
    storeIsFormFilled,
} from "../../../Redux/Slices/AuthSlice";
import { SelectorInterface } from "../../..";
import { useUserLoginMutation } from "../../../Redux/Api/api";
import { setUserAuthDetailsInLocalStorage } from "../../../global";
import { openAlert } from "../../../Redux/Slices/SnackbarSlice";

const defaultValues: RegisterCoachInterface = {
    coachFullName: "",
    coachDob: "",
    coachGender: "",
    coachEmail: "",
    coachSportsExpertise: "",
    coachCity: "",
    coachLocation: "",
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function RegisterCoach() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [userLogin, { isLoading }] = useUserLoginMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const token = selector.authSlice.userToken;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<RegisterCoachInterface>({ defaultValues });

    const onSubmit = async (data: RegisterCoachInterface) => {
        const reqObject = {
            url: "auth",
            body: {
                firebaseToken: token,
                role: "coach",
                isSignup: true,
            },
        };

        try {
            const response: any = await userLogin(reqObject).unwrap();
            if (response.data.accessToken) {
                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                dispatch(storeAuthToken(response.data.accessToken));
                dispatch(storeIsFormFilled(true));
                dispatch(
                    openAlert({
                        message: "Login successful",
                        severity: "success",
                    })
                );
                reset(defaultValues);
                navigate("/profile", { replace: true });
            }
        } catch (error: any) {
            console.log(error);
            dispatch(
                openAlert({
                    message: String(error.data.message),
                    severity: "error",
                })
            );
            navigate("/");
        }
    };

    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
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
                    </RegisterPlayerForm>
                </SectionWrapper>
            )}
        </>
    );
}
export default RegisterCoach;
