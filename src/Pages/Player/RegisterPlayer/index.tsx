import { BaseSyntheticEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
} from "../../../Redux/Slices/SelectOption";
import { SelectorInterface } from "../../..";
import { RegisterPlayerForm } from "./style";
import UserRoles from "../../../utils/UserRoles";
import { SectionWrapper } from "../../../Style/style";
import { openSnackbarFunction } from "../../../global";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import useDateValidate from "../../../Hooks/useDateValidate";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";

import Loader from "../../../Components/Loader";
import DropDown from "../../../Components/DropDown";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import { SelectOptionChipsInterface } from "../../../Components/ChipsContainer/ChipsContainer";

const defaultValues: RegisterPlayerInterface = {
    fullName: "",
    dob: "",
    email: "",
    gender: "",
    preferredSports: "",
};

function RegisterPlayer({ userFormSubmit }: UserFormSubmitPropInterface) {
    const [loading, setLoading] = useState<boolean>(false);

    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const chipsArray = selector.selectOptionSlice.array;
    const data = selector.getUserDetailsSlice.allSports;

    useEffect(() => {
        if (chipsArray.length) dispatch(storeDeleteSelectItem([]));
    }, []);

    useEffect(() => {
        setValue("preferredSports", chipsArray?.slice(-1)[0]?.name);
    }, [chipsArray]);

    const {
        watch,
        trigger,
        register,
        setValue,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const [customFieldError] = useDateValidate(watch("dob"));

    const onSubmit = (data: RegisterPlayerInterface, e: any) => {
        e.stopPropagation();
        if (customFieldError) return;

        const newDate = data.dob?.split("/");
        if (!chipsArray.length) {
            openSnackbarFunction(
                dispatch,
                "Please select atlease ONE sport",
                "error"
            );
        } else {
            const sportsIdArray: string[] = chipsArray?.map(
                (item: SelectOptionChipsInterface) => item._id
            );
            const submitData: RegisterPlayerInterface = {
                ...data,
                // @ts-ignore
                preferredSports: sportsIdArray,
                dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
            };
            userFormSubmit({
                role: UserRoles.PLAYER,
                bodyData: submitData,
                setLoading: setLoading,
            });
        }
    };

    const handleSelect = (e: BaseSyntheticEvent<HTMLSelectElement>) => {
        const _id = e.target.id;
        const name = e.target.innerHTML;
        if (!_id || !name) return;
        else {
            clearErrors("preferredSports");
            const itemExists = chipsArray?.find(
                (item: SelectOptionChipsInterface) => item._id === _id
            );
            if (itemExists) {
                openSnackbarFunction(
                    dispatch,
                    "Sport has already been selected!",
                    "info"
                );
                return;
            }
            const obj = { _id, name };
            dispatch(storeSelectOptionValue(obj));
        }
    };

    return (
        <>
            {loading ? (
                <Loader />
            ) : (
                <SectionWrapper>
                    <RegisterPlayerForm
                        onSubmit={handleSubmit(
                            (data: RegisterPlayerInterface, e) =>
                                onSubmit(data, e)
                        )}
                    >
                        <h2>Player Registration Form</h2>

                        {/****** NAME, DOB ******/}
                        <InputTextAndEmail
                            isRequired={true}
                            register={register}
                            errors={errors.fullName?.message || ""}
                            label="Full Name"
                            id="fullName"
                            errorMsg="* Please enter your name"
                            type="text"
                        />
                        <InputTextAndEmail
                            isRequired={true}
                            register={register}
                            errors={
                                customFieldError
                                    ? customFieldError
                                    : errors.dob?.message || ""
                            }
                            label="DOB"
                            id="dob"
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
                                label="male"
                                id="playerMale"
                                registerWith="gender"
                                errorMsg="* Please select your gender"
                            />
                            <InputRadio
                                register={register}
                                label="female"
                                id="playerFemale"
                                registerWith="gender"
                                errorMsg="* Please select your gender"
                            />
                        </div>
                        {errors.gender?.message ? (
                            <p className="invalid_form_error">
                                {errors.gender?.message}
                            </p>
                        ) : null}
                        {/****** GENDER ENDS ******/}

                        {/****** E-MAIL ******/}
                        <InputTextAndEmail
                            isRequired={true}
                            register={register}
                            errors={errors.email?.message || ""}
                            label="Email ID"
                            id="email"
                            errorMsg="* Please enter your email"
                            type="email"
                        />
                        {/****** E-MAIL ENDS ******/}

                        {/****** PREFERRED SPORTS ******/}
                        <DropDown
                            onClickFunc={handleSelect}
                            dropdownOptions={data}
                            trigger={trigger}
                            errors={errors?.preferredSports}
                            clearErrors={clearErrors}
                            register={register}
                            label="Preferred Sports"
                            registerWith="preferredSports"
                            errorMsg="* This field must be filled in"
                        />
                        {errors?.preferredSports && (
                            <p className="invalid_form_error">
                                {errors?.preferredSports?.message}
                            </p>
                        )}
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
            )}
        </>
    );
}
export default RegisterPlayer;
