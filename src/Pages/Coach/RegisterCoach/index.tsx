import { BaseSyntheticEvent, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { StandaloneSearchBox, LoadScript } from "@react-google-maps/api";

import Urls from "../../../utils/Urls";
import { SelectorInterface } from "../../..";
import { checkFutureDate, openSnackbarFunction } from "../../../global";
import { RegisterCoachInterface } from "./RegisterCoach";
import { RegisterUserForm } from "../../Registration/style";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";
import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
} from "../../../Redux/Slices/SelectOption";
import { SectionWrapper, StyledInputDiv } from "../../../Style/style";
import {
    useGetAllSportsQuery,
    useUserSignUpAndLoginMutation,
} from "../../../Redux/Api/api";

import Loader from "../../../Components/Loader";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import ChipsContainer from "../../../Components/ChipsContainer";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";
import { StyledSelectDiv } from "../../../Components/InputSelectOption/style";
import { SelectOptionArrayInterface } from "../../../Redux/Slices/Slices";
import { SelectOptionChipsInterface } from "../../../Components/ChipsContainer/ChipsContainer";

const defaultValues: RegisterCoachInterface = {
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    sportsExperties: "",
    location: "",
};

function RegisterCoach({ userFormSubmit }: UserFormSubmitPropInterface) {
    const dispatch = useDispatch();
    const inputRef = useRef<HTMLInputElement>();
    const selector = useSelector((store: SelectorInterface) => store);

    const { data } = useGetAllSportsQuery({ url: Urls.GET_SPORTS });
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();

    const [locationObj, setLocationObj] = useState<object>({});
    const [customFieldError, setCustomFieldError] = useState<string>("");

    const chipsArray = selector.selectOptionSlice.array;

    const {
        reset,
        watch,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterCoachInterface>({ defaultValues });

    const userDob = watch("dob");

    useEffect(() => {
        dispatch(storeDeleteSelectItem([]));
    }, []);

    useEffect(() => {
        if (checkFutureDate(userDob)) {
            setCustomFieldError("* Please provide valid DOB");
        } else {
            setCustomFieldError("");
        }
    }, [userDob]);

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
            const newData = data.dob.split("/");
            const sportsIdArray: string[] = chipsArray.map(
                (item: SelectOptionArrayInterface) => item.id
            );
            const submitData = {
                ...data,
                location: locationObj,
                sportsExperties: sportsIdArray,
                dob: newData[2] + "-" + newData[1] + "-" + newData[0],
            };
            userFormSubmit({
                role: "coach",
                reset,
                defaultValues,
                bodyData: submitData,
                userSignUpAndLogin,
            });
        }
    };

    const handlePlaceChanged = () => {
        // @ts-ignore
        const [place] = inputRef.current.getPlaces();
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
        const id = e.target[e.target.selectedIndex].id;
        const name = e.target[e.target.selectedIndex].value;
        if (!id || !name) return;
        else {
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
                        <div className="player_form_radio id_proof_radio">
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
                                {errors.gender?.message}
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
                        <StyledSelectDiv
                            error={errors?.sportsExperties ? "yes" : ""}
                        >
                            <label>Sports Expertise</label>
                            <ChipsContainer />
                            <div>
                                <select
                                    {...register("sportsExperties", {
                                        required: "* This field is required",
                                        onChange: (e) => handleSelect(e),
                                    })}
                                >
                                    <option disabled></option>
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
                                        {errors?.sportsExperties?.message}
                                    </p>
                                )}
                            </div>
                        </StyledSelectDiv>
                        {/****** SPORTS EXPERTISE ENDS ******/}

                        {/****** LOCATION ******/}
                        <StyledInputDiv error={errors.location?.message || ""}>
                            <div className="location-div">
                                <label>Location</label>
                                <LoadScript
                                    googleMapsApiKey={
                                        "*******************************"
                                    }
                                    libraries={["places"]}
                                >
                                    <StandaloneSearchBox
                                        onLoad={(ref) =>
                                            (inputRef.current = ref)
                                        }
                                        onPlacesChanged={handlePlaceChanged}
                                    >
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder=""
                                            {...register("location", {
                                                required:
                                                    "* Location is required",
                                            })}
                                        />
                                    </StandaloneSearchBox>
                                </LoadScript>
                            </div>
                            {errors && (
                                <p className="invalid_form_error">
                                    {errors.location?.message}
                                </p>
                            )}
                        </StyledInputDiv>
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
