import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    Box,
    Stack,
    Radio,
    Avatar,
    Button,
    Divider,
    Typography,
    FormControlLabel,
} from "@mui/material";
import {
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../../../global";
import {
    storeSportExpertiseArray,
    storeTrainingLocationsArray,
} from "../../../../../../Redux/Slices/AdminSlice";

import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import { bankNames } from "../../../../../../utils/BankNames";
import useDateValidate from "../../../../../../Hooks/useDateValidate";
import { useUpdateUserFromAdminMutation } from "../../../../../../Redux/Api/api";

import Loader from "../../../../../../Components/Loader";
import InputTypeFile from "../../../../../../Components/Admin/InputTypeFile";
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";

function CoachEditForm({
    setOpen,
    isLoading,
    userDpBlobUrl,
    handleChangeProfile,
}: any) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const allSportsArray: any[] = selector.getUserDetailsSlice.allSports;
    const allTrainingLocationsArray =
        selector.selectOptionSlice.allTrainingLocationsArray;
    const userDetails = selector.adminSlice.userProfileDetails;
    const sportExpertiseArray = selector.adminSlice.sportExpertiseArray;
    const trainingLocationsArray = selector.adminSlice.trainingLocationsArray;
    const userAccessToken = selector.authSlice.userAccessToken;

    const a = userDetails?.dob.split("T")[0].split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;

    const defaultValues = {
        fullName: userDetails?.fullName,
        dob: newDate,
        ifscCode: userDetails?.ifscCode,
        upiId: userDetails?.upiId,
        email: userDetails?.email,
        gender: userDetails?.gender,
        idProofs: "",
        idProofType: userDetails?.idProofType,
        bankName: userDetails?.bankName,
        accountNumber: userDetails?.accountNumber,
        sportsExperties: "",
        trainingLocations: "",
        vaccinationCertificates: "",
        academicCertificates: "",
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

    const [customFieldError] = useDateValidate(watch("dob"));
    const [updateUserFromAdmin] = useUpdateUserFromAdminMutation();
    const [loading, setLoading] = useState<boolean>(false);

    const handleFormSubmit = async (data: any) => {
        if (customFieldError) return;
        setLoading(true);

        const newDate = data.dob?.split("/");
        const trainingLocations = trainingLocationsArray.map(
            (item: any) => item._id
        );
        const arr = data.sportsExperties.map((item: any) => item._id);
        const rawData = {
            ...data,
            sportsExperties: JSON.stringify(arr),
            trainingLocations: JSON.stringify([...trainingLocations]),
            dob: newDate[2] + "-" + newDate[1] + "-" + newDate[0],
        };
        if (
            userDetails.academicCertificateUrls?.length &&
            !data.academicCertificates?.length
        ) {
            delete rawData["academicCertificates"];
        }
        if (userDetails?.idProofUrls?.length && !data.idProofs?.length) {
            delete rawData["idProofType"];
            delete rawData["idProofs"];
        }
        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: `${Urls.ADMIN_URL}/coaches/${userDetails._id}/profile`,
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
            openSnackbarFunction(dispatch, error?.data.message, "error");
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
                    sportsExperties: sportExpertiseArray,
                    trainingLocations: trainingLocationsArray,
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

            <AutocompleteChipsContainer
                label="Training Locaitons"
                registerWith="trainingLocations"
                control={control}
                trigger={trigger}
                clearErrors={clearErrors}
                defaultValues={userDetails?.trainingLocations}
                errorMsg="* Please choose training location(s)"
                error={errors?.trainingLocations?.message}
                listArray={allTrainingLocationsArray}
                storeArrayInRedux={storeTrainingLocationsArray}
            />

            <AutocompleteChipsContainer
                label="Sports Expertise"
                registerWith="sportsExperties"
                control={control}
                trigger={trigger}
                clearErrors={clearErrors}
                defaultValues={userDetails?.sportsExperties}
                errorMsg="* Please choose a sport"
                error={errors?.sportsExperties?.message}
                listArray={allSportsArray}
                storeArrayInRedux={storeSportExpertiseArray}
            />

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
                id="idProofs"
                isError={errors.idProofs?.message}
                errorMsg="* ID proof is required"
                register={register}
                trigger={trigger}
                clearErrors={clearErrors}
                registerWith="idProofs"
                urls={userDetails?.idProofUrls}
            />

            {/********* PAN CARD DOCUMENTS *********/}
            <Typography>Pan Card</Typography>
            <InputTypeFile
                id="panCard"
                isError={errors.panCard?.message}
                errorMsg="* Pan Card document is required"
                register={register}
                trigger={trigger}
                clearErrors={clearErrors}
                registerWith="panCard"
                urls={userDetails?.panCardUrls}
            />

            {/********* ACADEMIC CERTIFICATE *********/}
            <Typography>Academic Certificate</Typography>
            <InputTypeFile
                id="academicCertificates"
                isError={errors.academicCertificates?.message}
                errorMsg="* Pan Card document is required"
                register={register}
                trigger={trigger}
                clearErrors={clearErrors}
                registerWith="academicCertificates"
                urls={userDetails?.academicCertificateUrls}
            />

            {/********* ACADEMIC CERTIFICATE *********/}
            <Typography>Vaccination Certificate</Typography>
            <InputTypeFile
                id="vaccinationCertificates"
                isError={errors.vaccinationCertificates?.message}
                errorMsg="* Pan Card document is required"
                register={register}
                trigger={trigger}
                clearErrors={clearErrors}
                registerWith="vaccinationCertificates"
                urls={userDetails?.vaccineCertificateUrls}
            />

            <Stack gap="1rem">
                <Typography>Bank Details</Typography>
                <InputTypeSelect
                    array={bankNames}
                    value={userDetails?.bankName}
                    label="Bank Name"
                    errorMsg="* Please select a bank"
                    registerWith="bankName"
                    error={errors?.bankName?.message}
                    register={register}
                />
                <InputTypeTextAndEmail
                    type="text"
                    registerWith="accountNumber"
                    label="Account Number"
                    control={control}
                    register={register}
                    isError={!!errors?.accountNumber?.message}
                    helperText={errors?.accountNumber?.message}
                />
                <InputTypeTextAndEmail
                    type="text"
                    registerWith="ifscCode"
                    label="IFSC Code"
                    control={control}
                    register={register}
                    isError={!!errors?.ifscCode?.message}
                    helperText={errors?.ifscCode?.message}
                />
                <Typography variant="h5" textAlign="center">
                    OR
                </Typography>

                <InputTypeTextAndEmail
                    type="text"
                    registerWith="upiId"
                    label="UPI ID"
                    control={control}
                    register={register}
                    isError={!!errors?.upiId?.message}
                    helperText={errors?.upiId?.message}
                />
            </Stack>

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

export default CoachEditForm;
