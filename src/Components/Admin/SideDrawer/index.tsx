import { KeyboardEvent, MouseEvent } from "react";
import { useForm } from "react-hook-form";
import {
    Box,
    Chip,
    Stack,
    Radio,
    Avatar,
    Button,
    SwipeableDrawer,
    FormControlLabel,
    IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import InputTypeRadio from "../InputTypeRadio";
import InputTypeTextAndEmail from "../InputTypeTextAndEmail";
import avatarAdmin from "../../../Assets/avatarAdmin.webp";

function SideDrawer({ setOpen, open, defaultValues }: any) {
    const handleFormSubmit = (data: any) => {
        console.log(data);
    };

    const {
        watch,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    const injuries = watch("injuries");
    const healthIssues = watch("healthIssues");

    const toggleDrawer =
        (open: boolean) => (event: KeyboardEvent | MouseEvent) => {
            if (
                event &&
                event.type === "keydown" &&
                ((event as KeyboardEvent).key === "Tab" ||
                    (event as KeyboardEvent).key === "Shift")
            ) {
                return;
            }

            setOpen(open);
        };

    const list = () => (
        <Box
            sx={{
                width: 500,
                "& *": { fontFamily: "var(--admin-font) !important" },
            }}
            role="presentation"
        >
            <IconButton
                sx={{
                    float: "right",
                    margin: "5px 5px 0 0",
                    padding: "5px",
                    marginBottom: "-12px",
                }}
                onClick={toggleDrawer(false)}
            >
                <CloseIcon />
            </IconButton>
            <Stack
                component="form"
                sx={{
                    borderRadius: "12px",
                    backgroundColor: "white",
                    padding: "0 2rem 2rem",
                    width: "100%",
                }}
                spacing={1}
                onSubmit={handleSubmit((data) => handleFormSubmit(data))}
            >
                <Stack spacing={4}>
                    <Stack spacing={2} alignItems="center">
                        <Avatar
                            sx={{
                                width: "5rem",
                                height: "5rem",
                            }}
                            src={avatarAdmin}
                        />
                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "7px 9px",
                            }}
                        >
                            {["basketball", "cricket", "boxing", "chess"].map(
                                (sports) => {
                                    return (
                                        <Chip
                                            key={sports}
                                            label={sports}
                                            sx={{ textTransform: "capitalize" }}
                                        />
                                    );
                                }
                            )}
                        </Box>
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
                    <InputTypeTextAndEmail
                        type="text"
                        registerWith="goals"
                        label="Goals"
                        control={control}
                        register={register}
                        isError={!!errors?.goals?.message}
                        helperText={errors?.goals?.message}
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
                        label="past injury / injuries"
                        registerWith="injuries"
                        control={control}
                        isError={!!errors?.injuries?.message}
                        helperText={errors?.injuries?.message}
                    >
                        <FormControlLabel
                            value="yes"
                            control={<Radio />}
                            label="Yes"
                        />
                        <FormControlLabel
                            value="no"
                            control={<Radio />}
                            label="No"
                        />
                        <FormControlLabel
                            value="dnd"
                            control={<Radio />}
                            label="Don't Want To Disclose"
                        />
                    </InputTypeRadio>

                    {injuries === "yes" && (
                        <Box sx={{ marginTop: "10px !important" }}>
                            <InputTypeTextAndEmail
                                type="text"
                                registerWith="injuriesDescription"
                                label="What are your Past Injury / Injuries?"
                                control={control}
                                register={register}
                                isError={!!errors?.injuriesDescription?.message}
                                helperText={
                                    errors?.injuriesDescription?.message
                                }
                                isElementTextArea={true}
                            />
                        </Box>
                    )}

                    <InputTypeRadio
                        label="past health issues"
                        registerWith="healthIssues"
                        control={control}
                        isError={!!errors?.healthIssues?.message}
                        helperText={errors?.healthIssues?.message}
                    >
                        <FormControlLabel
                            value="yes"
                            control={<Radio />}
                            label="Yes"
                        />
                        <FormControlLabel
                            value="no"
                            control={<Radio />}
                            label="No"
                        />
                        <FormControlLabel
                            value="dnd"
                            control={<Radio />}
                            label="Don't Want To Disclose"
                        />
                    </InputTypeRadio>

                    {healthIssues === "yes" && (
                        <Box sx={{ marginTop: "10px !important" }}>
                            <InputTypeTextAndEmail
                                type="text"
                                registerWith="healthIssuesDescription"
                                label="Briefly describe your health issues"
                                control={control}
                                register={register}
                                isError={
                                    !!errors?.healthIssuesDescription?.message
                                }
                                helperText={
                                    errors?.healthIssuesDescription?.message
                                }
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
            </Stack>
        </Box>
    );

    return (
        <SwipeableDrawer
            anchor="right"
            open={open}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
            sx={{ zIndex: 1202 }}
        >
            {list()}
        </SwipeableDrawer>
    );
}

export default SideDrawer;
