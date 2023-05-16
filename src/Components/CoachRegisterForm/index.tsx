import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    useRef,
    useState,
    useEffect,
    useLayoutEffect,
    BaseSyntheticEvent,
} from "react";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";

import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
    storeTrainingLocations,
} from "../../Redux/Slices/SelectOption";
import Urls from "../../utils/Urls";
import { CoachRegForm } from "./style";
import { SelectorInterface } from "../..";
import { StyledInputDiv } from "../../Style/style";
import {
    GOOGLE_LOCATION_API_KEY,
    convertObjectToFormData,
    openSnackbarFunction,
} from "../../global";
import {
    useGetAcademiesQuery,
    useUpdateCoachProfileMutation,
} from "../../Redux/Api/api";
import { SelectOptionArrayInterface } from "../../Redux/Slices/Slices";
import { RegisterCoachInterface } from "../../Pages/Coach/RegisterCoach/RegisterCoach";

import DropDown from "../DropDown";
import InputRadio from "../InputRadio";
import ButtonCustom from "../ButtonCustom";
import InputWithTypeFile from "../InputWithTypeFile";
import InputTextAndEmail from "../InputTextAndEmail";
import useDateValidate from "../../Hooks/useDateValidate";
import { CoachRegisterFormPropsInterface } from "./CoachRegisterForm";
import { SelectOptionChipsInterface } from "../ChipsContainer/ChipsContainer";
import { storeDeleteTrainingLocations } from "../../Redux/Slices/SelectOption";

const placeLibraries = ["places"];

function CoachRegisterForm({
    defaultValues,
    userFormSubmit,
    setLoading,
}: CoachRegisterFormPropsInterface) {
    const dispatch = useDispatch();
    const inputRef = useRef<HTMLInputElement>();
    const selector = useSelector((store: SelectorInterface) => store);

    const [locationObj, setLocationObj] = useState<object>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const reqObj = {
        url: Urls.GET_ACADEMIES,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { data: academyArray } = useGetAcademiesQuery(reqObj);
    const [updateCoachProfile] = useUpdateCoachProfileMutation();

    const chipsArray = selector.selectOptionSlice.array;
    const trainingLocationsArray =
        selector.selectOptionSlice.trainingLocationsArray;
    const data = selector.getUserDetailsSlice.allSports;
    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const mode = userAccessToken ? "onChange" : undefined;

    const {
        watch,
        trigger,
        setValue,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm({ defaultValues, mode });

    const [customFieldError] = useDateValidate(watch("dob"));
    const isErrorExist = Object.keys(errors)?.length >= 1;

    useLayoutEffect(() => {
        dispatch(storeDeleteSelectItem(defaultValues.sportsExperties));
        dispatch(storeDeleteTrainingLocations(defaultValues.trainingLocations));
        if (userAccessToken) trigger();
    }, []);

    useEffect(() => {
        setValue("sportsExperties", chipsArray?.slice(-1)[0]?.name);
        setValue(
            "trainingLocations",
            trainingLocationsArray?.slice(-1)[0]?.title
        );

        if (userAccessToken) {
            if (!chipsArray?.length) {
                trigger("sportsExperties");
            }
            if (!trainingLocationsArray?.length) {
                trigger("trainingLocations");
            }
        }
    }, [chipsArray, trainingLocationsArray]);

    const handlePlaceChanged = () => {
        // @ts-ignore
        const [place] = inputRef?.current?.getPlaces();
        if (place) {
            const locationObj = {
                formattdAddress: place.formatted_address,
                latitude: place.geometry.location.lat(),
                longitude: place.geometry.location.lng(),
            };
            setLocationObj(locationObj);
        }
    };

    const handleSportsSelect = (e: BaseSyntheticEvent<HTMLSelectElement>) => {
        const _id = e.target.id;
        const name = e.target.innerHTML;
        if (!_id || !name) return;
        else {
            clearErrors("sportsExperties");
            const itemExists = chipsArray.find(
                (item: SelectOptionChipsInterface) => item._id === _id
            );
            if (itemExists) {
                openSnackbarFunction(
                    dispatch,
                    "Sport already selected !",
                    "info"
                );
                return;
            }
            const obj = { _id, name };
            dispatch(storeSelectOptionValue(obj));
        }
    };

    const handleTrainingLocationSelect = (
        e: BaseSyntheticEvent<HTMLSelectElement>
    ) => {
        const _id = e.target.id;
        if (!_id) return;
        else {
            clearErrors("trainingLocations");
            const itemExists = trainingLocationsArray?.find(
                (item: any) => item._id === _id
            );
            if (itemExists) {
                openSnackbarFunction(
                    dispatch,
                    "Location already selected !",
                    "error"
                );
                return;
            }
            const obj = academyArray?.data.find(
                (item: any) => item._id === _id
            );
            dispatch(storeTrainingLocations(obj));
        }
    };

    const handlePersonalDetailsSubmit = async (data: any) => {
        setIsLoading(true);
        delete data.location;
        const trainingLocations = trainingLocationsArray.map(
            (item: any) => item._id
        );
        const rawData = {
            ...data,
            sportsExperties: JSON.stringify([...data.sportsExperties]),
            trainingLocations: JSON.stringify([...trainingLocations]),
        };
        if (
            userData.academicCertificateUrls?.length &&
            !data.academicCertificates?.length
        ) {
            delete rawData["academicCertificates"];
        }
        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: Urls.UPDATE_COACH_PROFILE,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalFormData,
        };

        try {
            const response: any = await updateCoachProfile(reqObject);
            if (response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Personal details updated",
                    "success"
                );
                if (!userData.isRegistered) {
                    setTimeout(() => {
                        openSnackbarFunction(
                            dispatch,
                            "Please complete your KYC details also",
                            "info"
                        );
                    }, 4000);
                }
            } else if (!response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    response?.error?.data.message,
                    "error"
                );
            }
            setIsLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.message, "error");
            setIsLoading(false);
        }
    };

    const onSubmit = async (data: RegisterCoachInterface, e: any) => {
        e.stopPropagation();
        if (customFieldError) return;

        const newDate = data.dob.split("/");
        const sportsIdArray: string[] = chipsArray?.map(
            (item: SelectOptionArrayInterface) => item._id
        );
        const submitData = {
            ...data,
            location: locationObj,
            sportsExperties: sportsIdArray,
            experience: Number(data.experience),
            dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
        };

        userAccessToken
            ? handlePersonalDetailsSubmit(submitData)
            : userFormSubmit({
                  role: "coach",
                  bodyData: submitData,
                  setLoading: setLoading,
              });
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
                label="Email ID"
                id="email"
                errorMsg="* Please enter your Email"
                type="email"
            />
            {/****** E-MAIL ENDS ******/}

            {/****** SPORTS EXPERTISE ******/}
            <DropDown
                clearErrors={clearErrors}
                onClickFunc={handleSportsSelect}
                dropdownOptions={data}
                trigger={trigger}
                errors={errors?.sportsExperties}
                register={register}
                registerWith="sportsExperties"
                label="Sports Experties"
                errorMsg="* This field is required"
            />
            {errors?.sportsExperties && (
                <p className="invalid_form_error">
                    {errors?.sportsExperties?.message as string}
                </p>
            )}
            {/****** SPORTS EXPERTISE ENDS ******/}

            {userAccessToken ? (
                <>
                    {/****** VACCINATION CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="vaccinationCertificates"
                        label="Vaccination Certificate"
                        errors=""
                        errorMsg={false}
                        register={register}
                        trigger={trigger}
                        clearErrors={clearErrors}
                        registerWith="vaccinationCertificates"
                        urls={userData.vaccineCertificateUrls}
                    />
                    {/****** VACCINATION CERTIFICATE ENDS******/}

                    {/****** ACADEMIC CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="academicCertificates"
                        label="Academic Certificate"
                        errors={
                            (errors?.academicCertificates?.message as string) ||
                            ""
                        }
                        errorMsg="* Academic Certificate is required"
                        register={register}
                        trigger={trigger}
                        clearErrors={clearErrors}
                        registerWith="academicCertificates"
                        urls={userData.academicCertificateUrls}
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
                    type="tel"
                />
                // ****** EXPERIENCE ENDS ******
            )}

            {/****** TRAINING LOCATION ******/}
            {userAccessToken ? (
                <>
                    <DropDown
                        clearErrors={clearErrors}
                        onClickFunc={handleTrainingLocationSelect}
                        dropdownOptions={academyArray?.data}
                        errors={errors?.trainingLocations}
                        register={register}
                        trigger={trigger}
                        registerWith="trainingLocations"
                        label="Training Location"
                        errorMsg="* Training Location(s) is required"
                    />
                    {errors?.trainingLocations && (
                        <p className="invalid_form_error">
                            {errors?.trainingLocations?.message as string}
                        </p>
                    )}
                </>
            ) : (
                <StyledInputDiv
                    error={(errors.location?.message as string) || ""}
                >
                    <div className="location-div">
                        <label>Location</label>
                        <LoadScript
                            googleMapsApiKey={GOOGLE_LOCATION_API_KEY}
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
            {/****** TRAINING LOCATION ENDS ******/}

            <ButtonCustom
                type="submit"
                name={userAccessToken ? "save" : "continue"}
                padding={isLoading ? "6px 8px 1px 8px" : "8px"}
                disabled={
                    userAccessToken
                        ? isLoading || isErrorExist || !chipsArray?.length
                        : false
                }
                applyWidth={false}
                isLoading={isLoading}
                fontSize="14px"
            />
        </CoachRegForm>
    );
}

export default CoachRegisterForm;
