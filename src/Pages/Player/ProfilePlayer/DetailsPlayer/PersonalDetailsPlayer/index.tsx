import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Container } from "@mui/material";

import {
    convertObjectToFormData,
    openSnackbarFunction,
} from "../../../../../global";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";
import { RadioButtonDiv, PersonalDetailSection } from "./style";
import useDateValidate from "../../../../../Hooks/useDateValidate";
import { PlayerPersonalDetailsInterface } from "./PersonalDetailsPlayer";
import { useUpdatePlayerProfileMutation } from "../../../../../Redux/Api/api";

import InputRadio from "../../../../../Components/InputRadio";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputWithTypeFile from "../../../../../Components/InputWithTypeFile";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";

function PersonalDetailsPlayer() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const [loading, setLoading] = useState<boolean>(false);
    const [updatePlayerProfile] = useUpdatePlayerProfileMutation();

    const data = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const a = data.dob.substring(0, 10).split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;
    const VALUE_IS_YES = "yes";

    const idProofType =
        data.idProofType === "aadhaar"
            ? "Aadhaar Card"
            : data.idProofType === "pan"
            ? "Pan Card"
            : data.idProofType === "dl"
            ? "DL"
            : "";

    const defaultValues: PlayerPersonalDetailsInterface = {
        fullName: data.fullName,
        dob: newDate,
        gender: data.gender,
        email: data.email,
        idProofType: idProofType,
        idProofs: "",
        goals: data.goals,
        injuries: data.injuries,
        injuriesDescription: data.injuriesDescription,
        healthIssues: data.healthIssues,
        healthIssuesDescription: data.healthIssuesDescription,
        vaccineCertificates: "",
        vaccinationStatus: data.vaccinationStatus,
    };

    const {
        watch,
        trigger,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm<PlayerPersonalDetailsInterface>({
        defaultValues,
        mode: "onChange",
    });
    const isErrorExist = Object.keys(errors).length >= 1;

    const onSubmit = async (submitData: PlayerPersonalDetailsInterface) => {
        if (customFieldError) return;
        setLoading(true);
        const idProofType = submitData.idProofType?.split(" ")[0].toLowerCase();
        const newDate = submitData.dob?.split("/");
        const rawData = {
            ...submitData,
            idProofType,
            dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
        };

        // TO DELETE BELOW FIELDS FROM SUBMITTING DATA
        // WHEN USER WANTS TO SUBMIT THE FORM WITHOUT UPDATING HIS ID PROOFS
        if (data?.idProofUrls?.length && !submitData.idProofs?.length) {
            delete rawData["idProofType"];
            delete rawData["idProofs"];
        }
        if (
            submitData.vaccinationStatus === "yes" &&
            data?.vaccineCertificateUrls?.length &&
            !submitData.vaccineCertificates?.length
        ) {
            delete rawData["vaccinationStatus"];
            delete rawData["vaccineCertificates"];
        }
        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: Urls.UPDATE_PLAYER_PROFILE,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalFormData,
        };

        try {
            const response: any = await updatePlayerProfile(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Personal details updated",
                    "success"
                );
                navigate(Paths.PROFILE);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.message || error?.data?.message),
                "error"
            );
            setLoading(false);
        }
    };

    const [customFieldError] = useDateValidate(watch("dob"));

    const injuries = watch("injuries");
    const healthIssues = watch("healthIssues");
    const vaccinationStatus = watch("vaccinationStatus");
    const injuriesDescription = watch("injuriesDescription");
    const healthIssuesDescription = watch("healthIssuesDescription");

    useEffect(() => {
        trigger();
    }, []);

    useEffect(() => {
        if (vaccinationStatus != VALUE_IS_YES) {
            clearErrors("vaccineCertificates");
        }
        if (injuries != VALUE_IS_YES) {
            clearErrors("injuriesDescription");
        }
        if (healthIssues != VALUE_IS_YES) {
            clearErrors("healthIssuesDescription");
        }
    }, [vaccinationStatus, injuries, healthIssues]);

    return (
        <Container style={{ padding: 0 }}>
            <PersonalDetailSection>
                <form
                    onSubmit={handleSubmit(
                        (data: PlayerPersonalDetailsInterface) => onSubmit(data)
                    )}
                >
                    {/****** FULL NAME ******/}
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.fullName?.message || ""}
                        label="Full Name"
                        id="fullName"
                        errorMsg="* Please enter your Full Name"
                        type="text"
                    />
                    {/****** FULL NAME ENDS ******/}

                    {/****** DOB ******/}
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
                        // makeFieldDisable={userAccessToken}
                    />
                    {/****** DOB ENDS ******/}

                    {/****** GENDER ******/}
                    <label className="label_for_input" htmlFor="idProof">
                        Gender
                    </label>
                    <div className="id_proof_radio">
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
                        <p className="invalid_form_error _error">
                            {errors.gender?.message}
                        </p>
                    ) : null}
                    {/****** GENDER ENDS ******/}

                    {/****** EMAIL ******/}
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.email?.message || ""}
                        label="Email ID"
                        id="email"
                        errorMsg="* Please enter your Email"
                        type="email"
                    />
                    {/****** EMAIL ENDS ******/}

                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ******/}
                    <div>
                        <label className="label_for_input">ID Proof</label>
                        <div className="radio_button_container">
                            <InputRadio
                                register={register}
                                label="Aadhaar Card"
                                id="playerAadharCard"
                                registerWith="idProofType"
                                errorMsg="* Please choose/select your ID."
                            />
                            <InputRadio
                                register={register}
                                label="Pan Card"
                                id="playerPanCard"
                                registerWith="idProofType"
                                errorMsg="* Please choose/select your ID."
                            />
                            <InputRadio
                                register={register}
                                label="DL"
                                id="playerDL"
                                registerWith="idProofType"
                                errorMsg="* Please choose/select your ID."
                            />
                        </div>
                        <InputWithTypeFile
                            id="idProof"
                            errors={
                                errors?.idProofType?.message ||
                                errors.idProofs?.message ||
                                ""
                            }
                            errorMsg="* An ID proof is required"
                            register={register}
                            trigger={trigger}
                            clearErrors={clearErrors}
                            registerWith="idProofs"
                            urls={data.idProofUrls}
                        />
                        {errors.idProofType ? (
                            <p className="invalid_form_error">
                                {errors.idProofType?.message}
                            </p>
                        ) : errors.idProofs ? (
                            <p className="invalid_form_error">
                                {errors.idProofs?.message}
                            </p>
                        ) : null}
                    </div>
                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ENDS ******/}

                    {/****** GOALS ******/}
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.goals?.message || ""}
                        label="GOALS"
                        id="goals"
                        errorMsg="* Please input your goals"
                        placeholder="Tell us what do you want to achieve?"
                        type="text"
                    />
                    {/****** GOALS ENDS ******/}

                    {/****** PAST INJURIES ******/}
                    <label className="label_for_input">
                        Past Injury / Injuries
                    </label>
                    <div
                        className="id_proof_radio radio_toggle"
                        style={{
                            marginBottom:
                                injuries === VALUE_IS_YES ? "1rem" : "2rem",
                        }}
                    >
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesYes"
                                value={VALUE_IS_YES}
                                {...register("injuries", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesNo"
                                value="no"
                                {...register("injuries", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesDon_t"
                                value="dnd"
                                {...register("injuries", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.injuries?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.injuries?.message}
                        </p>
                    ) : null}

                    {injuries === VALUE_IS_YES ? (
                        <InputTextAndEmail
                            isRequired={true}
                            register={register}
                            errors={errors.injuriesDescription?.message || ""}
                            label="What are your Past Injury / Injuries?"
                            id="injuriesDescription"
                            errorMsg="* Please input a description"
                            type="text"
                            placeholder="Write in detail about your past injury"
                            className="injury-health-container"
                            textLength={injuriesDescription?.length}
                        />
                    ) : null}
                    {/****** PAST INJURIES ENDS ******/}

                    {/****** PAST HEALTH ISSUES ******/}
                    <label className="label_for_input">
                        Past Health issues
                    </label>
                    <div
                        className="id_proof_radio radio_toggle"
                        style={{
                            marginBottom:
                                healthIssues === VALUE_IS_YES ? "1rem" : "2rem",
                        }}
                    >
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesYes"
                                value={VALUE_IS_YES}
                                {...register("healthIssues", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesNo"
                                value="no"
                                {...register("healthIssues", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesDon_t"
                                value="dnd"
                                {...register("healthIssues", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.healthIssues?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.healthIssues?.message}
                        </p>
                    ) : null}

                    {healthIssues === VALUE_IS_YES ? (
                        <InputTextAndEmail
                            isRequired={true}
                            register={register}
                            errors={
                                errors.healthIssuesDescription?.message || ""
                            }
                            label="Briefly describe your health issues"
                            id="healthIssuesDescription"
                            errorMsg="* Please input a description"
                            type="textarea"
                            placeholder="Descirbe your health issues"
                            className="injury-health-container"
                            textLength={healthIssuesDescription?.length}
                        />
                    ) : null}
                    {/****** PAST HEALTH ISSUES ENDS ******/}

                    {/****** VACCINATION CERTIFICATE ******/}
                    <label className="label_for_input">
                        Have you been covid vaccinated?
                    </label>
                    <div
                        className="id_proof_radio radio_toggle"
                        style={{
                            marginBottom:
                                vaccinationStatus === VALUE_IS_YES
                                    ? "12px"
                                    : "2rem",
                        }}
                    >
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="vaccinationYes"
                                value={VALUE_IS_YES}
                                {...register("vaccinationStatus", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="vaccinationNo"
                                value="no"
                                {...register("vaccinationStatus", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="vaccinationDon_t"
                                value="dnd"
                                {...register("vaccinationStatus", {
                                    required: "* This field must be filled in",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.vaccinationStatus?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.vaccinationStatus?.message}
                        </p>
                    ) : null}

                    {vaccinationStatus === VALUE_IS_YES ? (
                        <InputWithTypeFile
                            id="vaccineCertificates"
                            label=""
                            errors={errors.vaccineCertificates?.message || ""}
                            errorMsg="* Vaccination Certificate is required"
                            register={register}
                            trigger={trigger}
                            clearErrors={clearErrors}
                            registerWith="vaccineCertificates"
                            urls={data.vaccineCertificateUrls}
                        />
                    ) : null}
                    {/****** VACCINATION CERTIFICATE ENDS******/}

                    <ButtonCustom
                        type="submit"
                        name="save"
                        padding="0.5rem 3rem"
                        disabled={isErrorExist || loading}
                        isLoading={loading}
                        applyWidth={false}
                        fontSize="14px"
                    />
                </form>
            </PersonalDetailSection>
        </Container>
    );
}

export default PersonalDetailsPlayer;
