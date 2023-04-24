import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import {
    useGetAllSportsQuery,
    useUserSignUpAndLoginMutation,
} from "../../../Redux/Api/api";
import { SelectorInterface } from "../../..";
import { openSnackbarFunction } from "../../../global";
import { SectionWrapper } from "../../../Style/style";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import { RegisterUserForm } from "../../Registration/style";
import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
} from "../../../Redux/Slices/SelectOption";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";

import Loader from "../../../Components/Loader";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import ChipsContainer from "../../../Components/ChipsContainer";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import { StyledSelectDiv } from "../../../Components/InputSelectOption/style";

const defaultValues: RegisterPlayerInterface = {
    playerFullName: "",
    playerDob: "",
    playerEmail: "",
    playerGender: "",
    playerPreferredSports: [],
};

function RegisterPlayer({ userFormSubmit }: UserFormSubmitPropInterface) {
    const { data } = useGetAllSportsQuery({ url: "sports/getSports" });
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();

    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const chipsArray = selector.selectOptionSlice.array;

    useEffect(() => {
        dispatch(storeDeleteSelectItem([]));
    }, []);

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const onSubmit = async (data: RegisterPlayerInterface, e: any) => {
        e.stopPropagation();
        if (!chipsArray.length) {
            openSnackbarFunction(
                dispatch,
                "Please select atlease ONE sport",
                "error"
            );
        } else {
            const submitData = { ...data, playerPreferredSports: chipsArray };
            userFormSubmit({
                role: "player",
                reset,
                defaultValues,
                userSignUpAndLogin,
            });
            // console.log("submitData", submitData);
        }
    };

    const handleSelect = (e: any) => {
        const id = e.target[e.target.selectedIndex].id;
        const name = e.target[e.target.selectedIndex].value;
        if (!id || !name) return;
        else {
            const itemExists = chipsArray.find((item: any) => item.id === id);
            if (itemExists) {
                openSnackbarFunction(
                    dispatch,
                    "Sport selected already !",
                    "error"
                );
                return;
            }
            const obj = { id, name };
            dispatch(storeSelectOptionValue(obj));
        }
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
                        <StyledSelectDiv
                            error={errors?.playerPreferredSports ? "yes" : ""}
                        >
                            <label>Preferred Sports</label>
                            <ChipsContainer />
                            <div>
                                <select
                                    {...register("playerPreferredSports", {
                                        required: "* This field is required",
                                        onChange: (e) => handleSelect(e),
                                    })}
                                >
                                    <option></option>
                                    {data ? (
                                        data?.data.map((item: any) => (
                                            <option
                                                key={item._id}
                                                id={item._id}
                                                value={item.name}
                                            >
                                                {item.name}
                                            </option>
                                        ))
                                    ) : (
                                        <option>Loading...</option>
                                    )}
                                </select>
                                {errors && (
                                    <p className="invalid_form_error">
                                        {errors?.playerPreferredSports?.message}
                                    </p>
                                )}
                            </div>
                        </StyledSelectDiv>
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
