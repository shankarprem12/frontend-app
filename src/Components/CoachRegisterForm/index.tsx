import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { BaseSyntheticEvent, useEffect, useRef, useState } from "react";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";

import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
} from "../../Redux/Slices/SelectOption";
import Paths from "../../utils/Paths";
import { CoachRegForm } from "./style";
import { SelectorInterface } from "../..";
import { StyledInputDiv } from "../../Style/style";
import { openSnackbarFunction } from "../../global";
import { useUserSignUpAndLoginMutation } from "../../Redux/Api/api";
import { SelectOptionArrayInterface } from "../../Redux/Slices/Slices";
import { RegisterCoachInterface } from "../../Pages/Coach/RegisterCoach/RegisterCoach";

import DropDown from "../DropDown";
import InputRadio from "../InputRadio";
import ButtonCustom from "../ButtonCustom";
import InputWithTypeFile from "../InputWithTypeFile";
import InputTextAndEmail from "../InputTextAndEmail";
import useDateValidate from "../../Hooks/useDateValidate";
import { SelectOptionChipsInterface } from "../ChipsContainer/ChipsContainer";

const placeLibraries = ["places"];

function CoachRegisterForm({ defaultValues, userFormSubmit }: any) {
    const {
        reset,
        watch,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm({ defaultValues });

    useEffect(() => {
        dispatch(storeDeleteSelectItem(defaultValues.sportsExperties));
    }, []);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>();
    const selector = useSelector((store: SelectorInterface) => store);
    const [userSignUpAndLogin] = useUserSignUpAndLoginMutation();

    const [customFieldError] = useDateValidate(watch("dob"));
    const [locationObj, setLocationObj] = useState<object>({});

    const chipsArray = selector.selectOptionSlice.array;
    const data = selector.getUserDetailsSlice.allSports;
    const userAccessToken = selector.authSlice.userAccessToken;

    const handlePlaceChanged = () => {
        // @ts-ignore
        const [place] = inputRef?.current?.getPlaces();
        if (place) {
            const locationObj = {
                formattedAddress: place.formatted_address,
                lat: String(place.geometry.location.lat()),
                long: String(place.geometry.location.lng()),
            };
            setLocationObj(locationObj);
        }
    };

    const handleSelect = (e: BaseSyntheticEvent<HTMLSelectElement>) => {
        const id = e.target.id;
        const name = e.target.innerHTML;
        if (!id || !name) return;
        else {
            clearErrors("sportsExperties");
            const itemExists = chipsArray.find(
                (item: SelectOptionChipsInterface) => item.id === id
            );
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

    const handlePersonalDetailsSubmit = (data: any) => {
        console.log("data", data);
        navigate(Paths.PROFILE + "/" + Paths.KYC_DETAILS);
    };

    const onSubmit = async (data: RegisterCoachInterface, e: any) => {
        e.stopPropagation();
        if (customFieldError) return;

        if (!chipsArray.length) {
            openSnackbarFunction(
                dispatch,
                "Please select atlease ONE sport",
                "error"
            );
        } else {
            const newDate = data.dob.split("/");
            const sportsIdArray: string[] = chipsArray.map(
                (item: SelectOptionArrayInterface) => item.id
            );
            const submitData = {
                ...data,
                location: locationObj,
                sportsExperties: sportsIdArray,
                dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
            };
            userAccessToken
                ? handlePersonalDetailsSubmit(submitData) // NEED TO INTEGRATE EDIT API FUNCTION HERE
                : userFormSubmit({
                      role: "coach",
                      reset,
                      defaultValues,
                      bodyData: submitData,
                      userSignUpAndLogin,
                  });
        }
    };

    return (
        <CoachRegForm
            token={userAccessToken}
            onSubmit={handleSubmit((data: RegisterCoachInterface, e) =>
                onSubmit(data, e)
            )}
        >
            {!userAccessToken && <h2>Coach Registration Form</h2>}

            {/****** NAME, DOB ******/}
            <InputTextAndEmail
                register={register}
                errors={errors.fullName?.message || ""}
                label="Full Name"
                id="fullName"
                errorMsg="* Please enter your name"
                type="text"
            />
            <InputTextAndEmail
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
            <div className="player_form_radio">
                <InputRadio
                    register={register}
                    label="male"
                    id="coachMale"
                    registerWith="gender"
                    errorMsg="* Please select your gender"
                />
                <InputRadio
                    register={register}
                    label="female"
                    id="coachFemale"
                    registerWith="gender"
                    errorMsg="* Please select your gender"
                />
            </div>
            {errors.gender?.message ? (
                <p className="invalid_form_error">
                    {errors?.gender?.message as string}
                </p>
            ) : null}
            {/****** GENDER ENDS ******/}

            {/****** E-MAIL ******/}
            <InputTextAndEmail
                register={register}
                errors={errors.email?.message || ""}
                label="Email"
                id="email"
                errorMsg="* Please enter your Email"
                type="email"
            />
            {/****** E-MAIL ENDS ******/}

            {/****** SPORTS EXPERTISE ******/}
            <DropDown
                onClickFunc={handleSelect}
                array={data}
                errors={errors?.sportsExperties}
                register={register}
                registerWith="sportsExperties"
                label="Sports Experties"
                errorMsg="* This field is required"
            />
            {errors?.sportsExperties && (
                <p className="invalid_form_error">
                    {String(errors?.sportsExperties?.message)}
                </p>
            )}
            {/****** SPORTS EXPERTISE ENDS ******/}

            {userAccessToken ? (
                <>
                    {/****** VACCINATION CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="vaccination"
                        label="Vaccination Certificate"
                        errors=""
                        errorMsg={false}
                        register={register}
                        registerWith="vaccination"
                    />
                    {/****** VACCINATION CERTIFICATE ENDS******/}

                    {/****** ACADEMIC CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="academic"
                        label="Academic Certificate"
                        errors={(errors?.academic?.message as string) || ""}
                        errorMsg="* academic Certificate is required"
                        register={register}
                        registerWith="academic"
                    />
                    {/****** ACADEMIC CERTIFICATE ENDS******/}
                </>
            ) : (
                // ****** EXPERIENCE ******
                <InputTextAndEmail
                    register={register}
                    errors={errors.experience?.message || ""}
                    label="Experience"
                    id="experience"
                    errorMsg="* Please enter your Experience"
                    type="number"
                />
                // ****** EXPERIENCE ENDS ******
            )}

            {/****** LOCATION ******/}
            {userAccessToken ? (
                "Academic Location Dropdown"
            ) : (
                <StyledInputDiv
                    error={(errors.location?.message as string) || ""}
                >
                    <div className="location-div">
                        <label>Location</label>
                        <LoadScript
                            googleMapsApiKey="*************************************"
                            // @ts-ignore
                            libraries={placeLibraries}
                        >
                            <StandaloneSearchBox
                                onLoad={(ref) => (inputRef.current = ref)}
                                onPlacesChanged={handlePlaceChanged}
                            >
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder=""
                                    {...register("location", {
                                        required: "* Location is required",
                                    })}
                                />
                            </StandaloneSearchBox>
                        </LoadScript>
                    </div>
                    {errors && (
                        <p className="invalid_form_error">
                            {errors.location?.message as string}
                        </p>
                    )}
                </StyledInputDiv>
            )}
            {/****** LOCATION ENDS ******/}

            <ButtonCustom
                type="submit"
                name="save"
                padding="8px"
                disabled={false}
                applyWidth={false}
                fontSize="14px"
            />
        </CoachRegForm>
    );
}

export default CoachRegisterForm;
