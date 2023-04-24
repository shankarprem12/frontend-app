import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { geocodeByAddress, getLatLng } from "react-google-places-autocomplete";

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
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    sportsExperties: "",
    location: "",
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function RegisterCoach({ userFormSubmit }: UserFormSubmitPropInterface) {
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [value, setValue] = useState(null);
    const ref = React.createRef();

    const {
        reset,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterCoachInterface>({ defaultValues });

    const onSubmit = async (data: RegisterCoachInterface, e: any) => {
        e.stopPropagation();
        const submitData = "";
        // userFormSubmit({
        //     role: "coach",
        //     reset,
        //     defaultValues,
        //     bodyData: submitData,
        //     userSignUpAndLogin,
        // });
        console.log(data);
    };

    const handleAddress = ({ description }: any) => {
        geocodeByAddress(description)
            .then((results) => getLatLng(results[0]))
            .then(({ lat, lng }) =>
                console.log("Successfully got latitude and longitude", {
                    lat,
                    lng,
                })
            )
            .catch((error) => console.error(error));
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
                            errors={errors.dob?.message || ""}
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
                                label="Male"
                                id="coachMale"
                                registerWith="gender"
                                errorMsg="* Please select your gender"
                            />
                            <InputRadio
                                register={register}
                                label="Female"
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
                        <InputSelectOption
                            label="Sports Expertise"
                            register={register}
                            registerWith="sportsExperties"
                            errorMsg="* Please select your sport"
                            array={sportsArray}
                            errors={errors.sportsExperties?.message || ""}
                        />
                        {/****** SPORTS EXPERTISE ENDS ******/}

                        {/****** LOCATION ******/}
                        <label style={{ marginBottom: "-15px" }}>
                            Location
                        </label>
                        <Controller
                            name="location"
                            control={control}
                            render={({ field: { ref, ...field } }: any) => (
                                <GooglePlacesAutocomplete
                                    {...field}
                                    apiKey="AIzaSyBw27PjTaOR58wpkfYh8qzYf9FaB_3uOOs"
                                    selectProps={{
                                        ...register("location", {
                                            required:
                                                "* Location is required !",
                                        }),
                                    }}
                                />
                            )}
                        />
                        {errors && (
                            <p className="invalid_form_error">
                                {errors.location?.message}
                            </p>
                        )}
                        {/* <GooglePlacesAutocomplete
                            debounce={800}
                            apiKey="AIzaSyBw27PjTaOR58wpkfYh8qzYf9FaB_3uOOs"
                            // @ts-ignore
                            onSelect={handleAddress}
                            renderSuggestions={(
                                active: any,
                                suggestions: any,
                                onSelectSuggestion: any
                            ) => (
                                <div className="suggestions-container">
                                    {suggestions.map((suggestion: any) => (
                                        <div
                                            className="suggestion"
                                            onClick={(event) =>
                                                onSelectSuggestion(
                                                    suggestion,
                                                    event
                                                )
                                            }
                                        >
                                            {suggestion.description}
                                        </div>
                                    ))}
                                </div>
                            )}
                        /> */}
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

// const GooglePlacesAutocompleteComponent = ({ error, ...field }: any) => {
//     return (
//         <div>
//             <GooglePlacesAutocomplete
//                 apiKey="AIzaSyBw27PjTaOR58wpkfYh8qzYf9FaB_3uOOs"
//                 selectProps={{ ...field, isClearable: true }}
//             />
//             {error && <p className="invalid_form_error">{error.message}</p>}
//         </div>
//     );
// };

// export const GooglePlacesComponent = React.forwardRef(
//     ({ error, ...field }: any) => {
//         return (
//             <div>
//                 <GooglePlacesAutocomplete />
//                 {error && <p className="invalid_form_error">{error.message}</p>}
//             </div>
//         );
//     }
// );
