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
import { bankNames } from "../../../../../../utils/BankNames";

import useDateValidate from "../../../../../../Hooks/useDateValidate";
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";
import {
    storeSportExpertiseArray,
    storeTrainingLocationsArray,
} from "../../../../../../Redux/Slices/AdminSlice";
import InputTypeFile from "../../../../../../Components/Admin/InputTypeFile";

function CoachEditForm({ handleChangeProfile, setOpen }: any) {
    const selector = useSelector((store: SelectorInterface) => store);
    const allSportsArray: any[] = selector.getUserDetailsSlice.allSports;
    const allTrainingLocationsArray =
        selector.selectOptionSlice.allTrainingLocationsArray;
    const userDetails = selector.adminSlice.userProfileDetails;
    const sportExpertiseArray = selector.adminSlice.sportExpertiseArray;
    const trainingLocationsArray = selector.adminSlice.trainingLocationsArray;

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
        accountNo: userDetails?.accountNumber,
        sportsExpertise: "",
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

    const handleFormSubmit = (data: any) => {
        if (customFieldError) return;
        console.log(data);
    };

    return (
        <Stack
            component="form"
            spacing={4}
            onSubmit={handleSubmit((data) => {
                handleFormSubmit({
                    ...data,
                    sportsExpertise: sportExpertiseArray,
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
                registerWith="sportsExpertise"
                control={control}
                trigger={trigger}
                clearErrors={clearErrors}
                defaultValues={userDetails?.sportsExperties}
                errorMsg="* Please choose a sport"
                error={errors?.sportsExpertise?.message}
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
                // urls={userDetails?.idProofUrls}
                urls={[]}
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
                // urls={userDetails?.panCardUrls}
                urls={[]}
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
                // urls={userDetails?.academicCertificateUrls}
                urls={[]}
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
                // urls={userDetails?.vaccineCertificateUrls}
                urls={[]}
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
                    registerWith="accountNo"
                    label="Account Number"
                    control={control}
                    register={register}
                    isError={!!errors?.accountNo?.message}
                    helperText={errors?.accountNo?.message}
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

export default CoachEditForm;
