import {
    useState,
    useEffect,
    useLayoutEffect,
    BaseSyntheticEvent,
} from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";

import { Box } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import {
    storeDeleteSelectItem,
    storeSelectOptionValue,
    storeTrainingLocations,
    storeDeleteTrainingLocations,
} from "../../Redux/Slices/SelectOption";
import Urls from "../../utils/Urls";
import { CoachRegForm } from "./style";
import TooltipCustom from "../Tooltip";
import { SelectorInterface } from "../..";
import UserRoles from "../../utils/UserRoles";
import { StyledInputDiv } from "../../Style/style";
import {
    checkObjectLength,
    openSnackbarFunction,
    convertObjectToFormData,
    GOOGLE_LOCATION_API_KEY,
} from "../../global";
import { useUpdateCoachProfileMutation } from "../../Redux/Api/api";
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

const placeLibraries: any = ["places"];

function CoachRegisterForm({
    defaultValues,
    userFormSubmit,
    setLoading,
}: CoachRegisterFormPropsInterface) {
    const dispatch = useDispatch();

    const selector = useSelector((store: SelectorInterface) => store);
    const [updateCoachProfile] = useUpdateCoachProfileMutation();

    const [locationObj, setLocationObj] = useState<any>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [autoComplete, setAutoComplete] = useState<any>(null);
    const [inputFieldValue, setInputFieldValue] = useState<string>("");

    const chipsArray = selector.selectOptionSlice.array;
    const data = selector.getUserDetailsSlice.allSports;
    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const mode = userAccessToken ? "onChange" : undefined;

    const trainingLocationsArray =
        selector.selectOptionSlice.trainingLocationsArray;
    const allTrainingLocationsArray =
        selector.selectOptionSlice.allTrainingLocationsArray;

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
    const newAcademies = watch("newAcademies");
    const isErrorExist = checkObjectLength(errors);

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

    useEffect(() => {
        if (userAccessToken && !inputFieldValue.length) setLocationObj({});
    }, [inputFieldValue]);

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_LOCATION_API_KEY,
        libraries: placeLibraries,
    });

    const onLoad = (map: any) => {
        setAutoComplete(map);
    };

    const handlePlaceChanged = () => {
        const place = autoComplete.getPlace();

        if (place) {
            const locationObj = {
                formattedAddress: place.formatted_address,
                latitude: place.geometry.location.lat(),
                longitude: place.geometry.location.lng(),
            };
            setLocationObj(locationObj);
        }
    };

    const handleAddOtherAcademy = () => {
        if (!newAcademies.length || !checkObjectLength(locationObj)) return;

        const itemExists = trainingLocationsArray?.find((item: any) => {
            if (item?.location) {
                return item?.location?.coordinates?.includes(
                    locationObj?.latitude || locationObj?.longitude
                );
            } else {
                return [item?.latitude, item?.longitude].includes(
                    locationObj?.latitude || locationObj?.longitude
                );
            }
        });

        if (Boolean(itemExists)) {
            openSnackbarFunction(
                dispatch,
                "Location with same latitude and longitude is already selected !",
                "info"
            );
            return;
        }

        dispatch(
            storeTrainingLocations({
                ...locationObj,
                _id: uuidv4(),
                remove: true,
                title: newAcademies,
            })
        );
        setInputFieldValue("");
        setLocationObj({});
        setValue("newAcademies", "");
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
                    "Sport has already been selected!",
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
                    "info"
                );
                return;
            }
            const obj = allTrainingLocationsArray.find(
                (item: any) => item._id === _id
            );
            dispatch(storeTrainingLocations(obj));
        }
    };

    const handlePersonalDetailsSubmit = async (data: any) => {
        setIsLoading(true);
        delete data.location;
        const trainingLocations = trainingLocationsArray
            .filter((item: any) => !item.remove)
            .map((item: any) => item._id);
        const newAcademies = trainingLocationsArray.filter(
            (item: any) => item.formattedAddress
        );

        const convertedLocationsArray: any = [];
        newAcademies.forEach((element: any) => {
            const { formattedAddress, latitude, longitude, title } = element;
            const outputObject = {
                title,
                location: {
                    latitude,
                    longitude,
                    formattedAddress,
                },
            };
            convertedLocationsArray.push(outputObject);
        });

        const rawData = {
            ...data,
            newAcademies: JSON.stringify(convertedLocationsArray),
            sportsExperties: JSON.stringify([...data.sportsExperties]),
            trainingLocations: JSON.stringify(
                trainingLocations.filter((item: string) => item != null)
            ),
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
            const response: any = await updateCoachProfile(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Personal details updated",
                    "success"
                );
            }
            setIsLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.message || error?.data?.message),
                "error"
            );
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
                  role: UserRoles.COACH,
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
                isRequired={true}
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
                // makeFieldDisable={userAccessToken}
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
                    {String(errors?.gender?.message)}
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
                label="Sports Expertise"
                errorMsg="* This field must be filled in"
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
                        errors={errors?.academicCertificates?.message}
                        errorMsg="* Academic Certificate is mandatory"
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
                    isRequired={true}
                    register={register}
                    errors={errors.experience?.message || ""}
                    label="Experience"
                    id="experience"
                    errorMsg="* Please enter your Experience"
                    placeholder="Experience in years"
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
                        dropdownOptions={allTrainingLocationsArray}
                        errors={errors?.trainingLocations}
                        register={register}
                        trigger={trigger}
                        registerWith="trainingLocations"
                        label="Training Location"
                        errorMsg="* Training Location(s) are required"
                    />
                    {errors?.trainingLocations && (
                        <p
                            className="invalid_form_error"
                            style={{ marginTop: "-2rem" }}
                        >
                            {String(errors?.trainingLocations?.message)}
                        </p>
                    )}

                    <Box
                        sx={{
                            position: "relative",
                            "& label": { display: "none" },
                            " input": {
                                padding:
                                    "0.5rem 2.5rem 0.5rem 0.5rem !important",
                            },
                        }}
                    >
                        <InputTextAndEmail
                            isRequired={false}
                            register={register}
                            errors=""
                            label=""
                            id="newAcademies"
                            errorMsg=""
                            placeholder="Add other academy"
                            type="text"
                        />

                        <Box
                            sx={{
                                position: "absolute",
                                color:
                                    inputFieldValue.length &&
                                    checkObjectLength(locationObj)
                                        ? "var(--color-primary)"
                                        : "gray",
                                cursor:
                                    inputFieldValue.length &&
                                    checkObjectLength(locationObj)
                                        ? "pointer"
                                        : "not-allowed",
                                top: "49%",
                                right: "0.4rem",
                                transform: "translate(0, -50%)",
                            }}
                        >
                            <TooltipCustom
                                title={
                                    inputFieldValue.length &&
                                    checkObjectLength(locationObj)
                                        ? "Add training location"
                                        : ""
                                }
                                placement="top"
                            >
                                <AddCircleIcon
                                    onClick={handleAddOtherAcademy}
                                />
                            </TooltipCustom>
                        </Box>
                    </Box>

                    {newAcademies?.length ? (
                        <StyledInputDiv error="">
                            {isLoaded ? (
                                <Autocomplete
                                    onPlaceChanged={handlePlaceChanged}
                                    onLoad={onLoad}
                                >
                                    <input
                                        type="text"
                                        placeholder="Choose Location"
                                        style={{ marginTop: "-1rem" }}
                                        onChange={(e) =>
                                            setInputFieldValue(e.target.value)
                                        }
                                    />
                                </Autocomplete>
                            ) : (
                                "Loading..."
                            )}
                        </StyledInputDiv>
                    ) : null}
                </>
            ) : (
                <StyledInputDiv error={errors?.location?.message || ""}>
                    <div className="location-div">
                        <label>Location</label>
                        {isLoaded ? (
                            <Autocomplete
                                onPlaceChanged={handlePlaceChanged}
                                onLoad={onLoad}
                            >
                                <input
                                    type="text"
                                    placeholder=""
                                    {...register("location", {
                                        required:
                                            "* Location is a mandatory requirement",
                                    })}
                                />
                            </Autocomplete>
                        ) : (
                            "Loading..."
                        )}
                    </div>

                    {errors.location?.message && (
                        <p className="invalid_form_error">
                            {String(errors.location?.message)}
                        </p>
                    )}
                </StyledInputDiv>
            )}
            {/****** TRAINING LOCATION ENDS ******/}

            <div>
                <ButtonCustom
                    type="submit"
                    name={userAccessToken ? "save" : "continue"}
                    padding="8px"
                    disabled={
                        userAccessToken
                            ? isLoading ||
                              isErrorExist ||
                              !chipsArray?.length ||
                              newAcademies?.length
                            : false
                    }
                    applyWidth={false}
                    isLoading={isLoading}
                    fontSize="14px"
                />
            </div>
        </CoachRegForm>
    );
}

export default CoachRegisterForm;
