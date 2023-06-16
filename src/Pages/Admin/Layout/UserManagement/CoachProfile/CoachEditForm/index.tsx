import { useForm } from "react-hook-form";
import {
    Box,
    Stack,
    Radio,
    Avatar,
    Button,
    Typography,
    FormControlLabel,
} from "@mui/material";
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import { bankNames } from "../../../../../../utils/BankNames";

function CoachEditForm({
    defaultValues,
    handleFormSubmit,
    playerProfilePic,
    handleChangeProfile,
}: any) {
    const {
        watch,
        control,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    return (
        <Stack
            component="form"
            spacing={4}
            onSubmit={handleSubmit((data) => handleFormSubmit(data))}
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
                    src={playerProfilePic}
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
                label="Date or birth"
                control={control}
                register={register}
                isError={!!errors?.dob?.message}
                helperText={errors?.dob?.message}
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
                registerWith="phone"
                label="Phone No."
                control={control}
                register={register}
                isError={!!errors?.phone?.message}
                helperText={errors?.phone?.message}
            />

            <AutocompleteChipsContainer
                control={control}
                label="Training Locaitons"
                registerWith="trainingLocations"
                clearErrors={clearErrors}
                listArray={["academy1", "academy2", "academy3", "academy4"]}
            />

            <AutocompleteChipsContainer
                control={control}
                label="Sports Expertise"
                registerWith="sportsExpertise"
                clearErrors={clearErrors}
                listArray={["basketball", "cricket", "boxing", "chess"]}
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

            <InputTypeRadio
                label="ID Proof"
                registerWith="idProof"
                control={control}
                isError={!!errors?.injuries?.message}
                helperText={errors?.injuries?.message}
            >
                <FormControlLabel
                    value="aadhaarCard"
                    control={<Radio />}
                    label="Aadhaar Card"
                />
                <FormControlLabel
                    value="panCard"
                    control={<Radio />}
                    label="Pan Card"
                />
                <FormControlLabel value="dl" control={<Radio />} label="DL" />
            </InputTypeRadio>

            <Stack gap="1rem">
                <Typography>Bank Details</Typography>
                <InputTypeSelect array={bankNames} label="Bank Name" />
                <InputTypeTextAndEmail
                    type="text"
                    registerWith="accountNo"
                    label="Account Number"
                    control={control}
                    register={register}
                    isError={!!errors?.email?.message}
                    helperText={errors?.email?.message}
                />
                <InputTypeTextAndEmail
                    type="text"
                    registerWith="ifscCode"
                    label="IFSC Code"
                    control={control}
                    register={register}
                    isError={!!errors?.email?.message}
                    helperText={errors?.email?.message}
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
                    isError={!!errors?.email?.message}
                    helperText={errors?.email?.message}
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
