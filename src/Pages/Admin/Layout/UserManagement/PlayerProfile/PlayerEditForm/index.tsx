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
import InputTypeRadio from "../../../../../../Components/Admin/InputTypeRadio";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AutocompleteChipsContainer from "../../../../../../Components/Admin/AutocompleteChipsContainer";

function PlayerEditForm({
    defaultValues,
    playerProfilePic,
    handleFormSubmit,
    handleChangeProfile,
}: any) {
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
    const selector = useSelector((store: SelectorInterface) => store);
    const allSportsArray: any[] = selector.getUserDetailsSlice.allSports;
    const preferredSportsArray = selector.adminSlice.playerPreferredSportsArray;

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
                label="Date of birth"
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
                errorMsg="* Please choose a sport"
                listArray={allSportsArray}
                error={errors?.preferredSports?.message}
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
