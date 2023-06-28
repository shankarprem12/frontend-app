import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    Box,
    Stack,
    Radio,
    Avatar,
    Button,
    Typography,
    FormControlLabel,
    Divider,
} from "@mui/material";

import {
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../../../global";
import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import useDateValidate from "../../../../../../Hooks/useDateValidate";
import { useUpdateUserFromAdminMutation } from "../../../../../../Redux/Api/api";
import { storePlayerPreferredSportsArray } from "../../../../../../Redux/Slices/AdminSlice";

import Loader from "../../../../../../Components/Loader";
import InputTypeFile from "../../../../../../Components/Admin/InputTypeFile";
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";

function PlayerEditForm({
    setOpen,
    isLoading,
    userDpBlobUrl,
    handleChangeProfile,
}: any) {
    const selector = useSelector((store: SelectorInterface) => store);
    const allSportsArray: any[] = selector.getUserDetailsSlice.allSports;
    const preferredSportsArray = selector.adminSlice.playerPreferredSportsArray;
    const userDetails = selector.adminSlice.userProfileDetails;
    const userAccessToken = selector.authSlice.userAccessToken;

    const dispatch = useDispatch();
    const [loading, setLoading] = useState<boolean>(false);
    const [updateUserFromAdmin] = useUpdateUserFromAdminMutation();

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

    useEffect(() => {
        trigger();
    }, []);

    const handleFormSubmit = async (submitData: any) => {
        if (customFieldError) return;
        setLoading(true);
        const idProofType = submitData.idProofType?.split(" ")[0].toLowerCase();
        const newDate = submitData.dob?.split("/");
        const arr = submitData.preferredSports.map((item: any) => item._id);

        const rawData = {
            ...submitData,
            idProofType,
            preferredSports: JSON.stringify(arr),
            dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
        };
        // TO DELETE BELOW FIELDS FROM SUBMITTING DATA
        // WHEN USER WANTS TO SUBMIT THE FORM WITHOUT UPDATING HIS ID PROOFS
        if (userDetails?.idProofUrls?.length && !submitData.idProofs?.length) {
            delete rawData["idProofType"];
            delete rawData["idProofs"];
        }
        if (
            submitData.vaccinationStatus === "yes" &&
            userDetails?.vaccineCertificateUrls?.length &&
            !submitData.vaccineCertificates?.length
        ) {
            delete rawData["vaccinationStatus"];
            delete rawData["vaccineCertificates"];
        }
        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: `${Urls.ADMIN_URL}/players/${userDetails._id}/profile`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalFormData,
        };
        try {
            const response: any = await updateUserFromAdmin(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Personal details updated",
                    "success"
                );
                setOpen(false);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.data.message),
                "error"
            );
            setLoading(false);
        }
    };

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

                    "& > div:nth-of-type(2)": {
                        position: "absolute",
                        top: "1.6rem",
                    },
                }}
            >
                <Avatar
                    sx={{
                        width: "6rem",
                        height: "6rem",
                    }}
                    src={isLoading ? "" : userDpBlobUrl}
                />
                {isLoading && <Loader minHeight="0" color="primary" />}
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
                >
                    Change profile pic
                </Typography>
                <input
                    type="file"
                    id="admin-change-profile"
                    style={{ display: "none" }}
                    onChange={handleChangeProfile}
                />
            </Stack>

            <Divider
                sx={{
                    // width: "calc(100% + 4rem)",
                    // marginLeft: "-2rem !important",
                    marginBottom: "1rem !important",
                    borderTop: "1px solid var(--admin-mui-input-border)",
                }}
            />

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
                    disabled={loading}
                    size="large"
                    type="submit"
                    variant="contained"
                    sx={{
                        borderRadius: "12px",
                        textTransform: "capitalize",
                        float: "right",
                        width: "130px",
                    }}
                >
                    {loading ? "Saving..." : "Save details"}
                </Button>
            </Box>
        </Stack>
    );
}

export default PlayerEditForm;
