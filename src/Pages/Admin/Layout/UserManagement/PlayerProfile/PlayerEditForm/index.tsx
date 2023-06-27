import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import {
    Box,
    Stack,
    Radio,
    Avatar,
    Button,
    Typography,
    FormControlLabel,
} from "@mui/material";

import { SelectorInterface } from "../../../../../..";
import useDateValidate from "../../../../../../Hooks/useDateValidate";
import InputTypeFile from "../../../../../../Components/Admin/InputTypeFile";
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";
import { storePlayerPreferredSportsArray } from "../../../../../../Redux/Slices/AdminSlice";

function PlayerEditForm({ handleChangeProfile }: any) {
    const selector = useSelector((store: SelectorInterface) => store);
    const allSportsArray: any[] = selector.getUserDetailsSlice.allSports;
    const preferredSportsArray = selector.adminSlice.playerPreferredSportsArray;
    const userDetails = selector.adminSlice.userProfileDetails;

    const a = userDetails?.dob.split("T")[0].split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;

    let defaultValues = {
        fullName: userDetails?.fullName,
        dob: newDate,
        email: userDetails?.email,
        goals: userDetails?.goals,
        gender: userDetails?.gender,
        preferredSports: "",
        injuries: userDetails?.injuries,
        injuriesDescription: userDetails?.injuriesDescription || "",
        healthIssues: userDetails?.healthIssues,
        healthIssuesDescription: userDetails?.healthIssuesDescription || "",
        idProofs: "",
        idProofType: userDetails?.idProofType,
        vaccineCertificates: "",
        vaccinationStatus: userDetails?.vaccinationStatus,
    };

    const {
        watch,
        control,
        trigger,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    const injuries = watch("injuries");
    const healthIssues = watch("healthIssues");
    const vaccinationStatus = watch("vaccinationStatus");
    const [customFieldError] = useDateValidate(watch("dob"));

    const handleFormSubmit = (data: any) => {
        if (customFieldError) return;
        console.log(data);
    };

    useEffect(() => {
        trigger();
    }, []);

    return (
        <Stack
            component="form"
            spacing={4}
            onSubmit={handleSubmit((data) => {
                handleFormSubmit({
                    ...data,
                    preferredSports: preferredSportsArray,
                });
            })}
        >
            <Stack
                alignItems="center"
                gap="10px"
                sx={{
                    position: "relative",
                    width: "max-content",
                    margin: "auto",
                }}
            >
                <Avatar
                    sx={{
                        width: "6rem",
                        height: "6rem",
                    }}
                    src={userDetails?.profileImageUrl}
                />
                <Typography
                    component="label"
                    htmlFor="admin-change-profile"
                    sx={{
                        color: "var(--admin-mui-primary)",
                        textDecoration: "underline",
                        fontSize: "0.8rem",
                        cursor: "pointer",

                        "&:active": {
                            color: "red",
                        },
                    }}
                    onClick={handleChangeProfile}
                >
                    Change profile pic
                </Typography>
                <input
                    type="file"
                    id="admin-change-profile"
                    style={{ display: "none" }}
                />
            </Stack>

            <InputTypeTextAndEmail
                type="text"
                registerWith="fullName"
                label="Full Name"
                control={control}
                register={register}
                isError={!!errors?.fullName?.message}
                helperText={errors?.fullName?.message}
            />

            <InputTypeTextAndEmail
                type="text"
                registerWith="dob"
                label="Date of birth"
                control={control}
                register={register}
                isError={!!errors?.dob?.message || !!customFieldError}
                helperText={errors?.dob?.message || customFieldError}
            />

            <InputTypeTextAndEmail
                type="email"
                registerWith="email"
                label="E-mail"
                control={control}
                register={register}
                isError={!!errors?.email?.message}
                helperText={errors?.email?.message}
            />

            <InputTypeTextAndEmail
                type="text"
                registerWith="goals"
                label="Goals"
                control={control}
                register={register}
                isError={!!errors?.goals?.message}
                helperText={errors?.goals?.message}
            />

            <AutocompleteChipsContainer
                label="Preferred Sports"
                registerWith="preferredSports"
                control={control}
                trigger={trigger}
                clearErrors={clearErrors}
                defaultValues={userDetails?.preferredSports}
                errorMsg="* Please choose a sport"
                listArray={allSportsArray}
                error={errors?.preferredSports?.message}
                storeArrayInRedux={storePlayerPreferredSportsArray}
            />

            {/********* GENDER *********/}
            <InputTypeRadio
                label="gender"
                registerWith="gender"
                control={control}
                isError={!!errors?.gender?.message}
                helperText={errors?.gender?.message}
            >
                <FormControlLabel
                    value="female"
                    control={<Radio />}
                    label="Female"
                />
                <FormControlLabel
                    value="male"
                    control={<Radio />}
                    label="Male"
                />
            </InputTypeRadio>

            {/********* PAST INJURIES *********/}
            <InputTypeRadio
                label="past injury / injuries"
                registerWith="injuries"
                control={control}
                isError={!!errors?.injuries?.message}
                helperText={errors?.injuries?.message}
            >
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
                <FormControlLabel
                    value="dnd"
                    control={<Radio />}
                    label="Don't Want To Disclose"
                />
            </InputTypeRadio>

            {injuries === "yes" && (
                <Box sx={{ marginTop: "1rem !important" }}>
                    <InputTypeTextAndEmail
                        type="text"
                        registerWith="injuriesDescription"
                        label="What are your Past Injury / Injuries?"
                        control={control}
                        register={register}
                        isError={!!errors?.injuriesDescription?.message}
                        helperText={errors?.injuriesDescription?.message}
                        isElementTextArea={true}
                    />
                </Box>
            )}

            {/********* PAST HEALTH ISSUES *********/}
            <InputTypeRadio
                label="past health issues"
                registerWith="healthIssues"
                control={control}
                isError={!!errors?.healthIssues?.message}
                helperText={errors?.healthIssues?.message}
            >
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
                <FormControlLabel
                    value="dnd"
                    control={<Radio />}
                    label="Don't Want To Disclose"
                />
            </InputTypeRadio>

            {healthIssues === "yes" && (
                <Box sx={{ marginTop: "1rem !important" }}>
                    <InputTypeTextAndEmail
                        type="text"
                        registerWith="healthIssuesDescription"
                        label="Briefly describe your health issues"
                        control={control}
                        register={register}
                        isError={!!errors?.healthIssuesDescription?.message}
                        helperText={errors?.healthIssuesDescription?.message}
                        isElementTextArea={true}
                    />
                </Box>
            )}

            {/********* ID PROOF DOCUMENTS *********/}
            <InputTypeRadio
                label="ID Proof"
                registerWith="idProofType"
                control={control}
                isError={!!errors?.idProofType?.message}
                helperText={errors?.idProofType?.message}
            >
                <FormControlLabel
                    value="aadhaar"
                    control={<Radio />}
                    label="Aadhaar Card"
                />
                <FormControlLabel
                    value="pan"
                    control={<Radio />}
                    label="Pan Card"
                />
                <FormControlLabel value="dl" control={<Radio />} label="DL" />
            </InputTypeRadio>

            <InputTypeFile
                id="idProof"
                isError={errors.idProofs?.message}
                errorMsg="* ID proof is required"
                register={register}
                trigger={trigger}
                clearErrors={clearErrors}
                registerWith="idProofs"
                urls={userDetails?.idProofUrls}
            />

            {/********* COVID VACCINATION CERTIFICATE *********/}
            <InputTypeRadio
                label="Have you been covid vaccinated?"
                registerWith="vaccinationStatus"
                control={control}
                isError={!!errors?.vaccinationStatus?.message}
                helperText={errors?.vaccinationStatus?.message}
            >
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
                <FormControlLabel
                    value="dnd"
                    control={<Radio />}
                    label="Don't Want To Disclose"
                />
            </InputTypeRadio>

            {vaccinationStatus === "yes" && (
                <InputTypeFile
                    id="vaccineCertificates"
                    isError={errors.vaccineCertificates?.message}
                    errorMsg="* Vaccine Certificates is required"
                    register={register}
                    trigger={trigger}
                    clearErrors={clearErrors}
                    registerWith="vaccineCertificates"
                    urls={userDetails?.vaccineCertificateUrls}
                />
            )}

            <Box>
                <Button
                    disableElevation
                    size="large"
                    type="submit"
                    variant="contained"
                    sx={{
                        borderRadius: "12px",
                        textTransform: "capitalize",
                        float: "right",
                        width: "max-content",
                    }}
                >
                    Save details
                </Button>
            </Box>
        </Stack>
    );
}

export default PlayerEditForm;
