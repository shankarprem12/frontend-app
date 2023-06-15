import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
    Box,
    Chip,
    Paper,
    Avatar,
    Button,
    SvgIcon,
    Divider,
    Typography,
    FormHelperText,
    Stack,
    FormControlLabel,
    Radio,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

import { borderRadius } from "../../";
import { scrollToTop } from "../../../../../global";
import avatarAdmin from "../../../../../Assets/avatarAdmin.webp";
import SideDrawer from "../../../../../Components/Admin/SideDrawer";
import InputTypeTextAndEmail from "../../../../../Components/Admin/InputTypeTextAndEmail";
import InputTypeRadio from "../../../../../Components/Admin/InputTypeRadio";
import { useForm } from "react-hook-form";

const boxShadow =
    "rgba(0, 0, 0, 0.07) 0px 5px 22px, rgba(0, 0, 0, 0.03) 0px 0px 0px 0.5px";

const defaultValues = {
    fullName: "player name",
    dob: "10/08/1990",
    email: "hello_world@gmail.com",
    goals: "A basket ball player",
    gender: "male",
    injuries: "yes",
    injuriesDescription: "Hello world I am not injured.",
    healthIssues: "yes",
    healthIssuesDescription: "Hello world I don't have any issue.",
    phone: 9876543210,
};

function UserDetails() {
    const params = useParams();
    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleEditClick = () => {
        setOpen(true);
    };

    return (
        <Box
            component="section"
            sx={{
                width: "calc(100% + 48px)",
                marginLeft: "-1.5rem",
                marginTop: "-10px",
                padding: "16px 2.4rem",
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontSize: "1.5rem",
                    fontWeight: "var(--font500)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textTransform: "capitalize",
                    mb: 2,
                }}
            >
                <Box>
                    player name's Profile
                    <FormHelperText sx={{ margin: "0 0 0 3px" }}>
                        This Profile details can be edited.
                    </FormHelperText>
                </Box>
                <Button
                    color="inherit"
                    variant="outlined"
                    startIcon={
                        <SvgIcon fontSize="small">
                            <EditIcon />
                        </SvgIcon>
                    }
                    sx={{
                        textTransform: "capitalize",
                        borderRadius,
                        padding: "8px",
                    }}
                    onClick={handleEditClick}
                >
                    Edit details
                </Button>
            </Typography>

            <Paper
                sx={{
                    boxShadow,
                    borderRadius,
                    padding: "1.5rem 1.5rem 2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <Avatar
                        sx={{
                            width: "5rem",
                            height: "5rem",
                        }}
                        src={avatarAdmin}
                    />
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: "1.2rem",
                            textTransform: "capitalize",

                            "& span": {
                                display: "inline-block",
                                marginBottom: "2px",

                                "&:first-of-type": {
                                    fontSize: "1.2rem",
                                    fontWeight: "var(--font500)",
                                },
                                "&:nth-of-type(2)": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                },
                                "&:last-of-type": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                    textTransform: "initial",
                                },
                            },
                        }}
                    >
                        <Box component="span">player name</Box> <br />
                        <Box component="span">Male</Box> <br />
                        <Box component="span">hello_world@gmail.com</Box>
                    </Typography>
                </Box>

                <Divider
                    sx={{ width: "calc(100% + 3rem)", marginLeft: "-1.5rem" }}
                />

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(5, 1fr)",
                        gap: "2rem",
                    }}
                >
                    <Box>
                        <KeyTypography>Full Name</KeyTypography>
                        <ValueTypography>
                            <span style={{ textTransform: "capitalize" }}>
                                player name
                            </span>
                        </ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Date of birth</KeyTypography>
                        <ValueTypography>10/08/1995</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Phone No.</KeyTypography>
                        <ValueTypography>+91-9876543210</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Gender</KeyTypography>
                        <ValueTypography>Male</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Goal</KeyTypography>
                        <ValueTypography>
                            Lorem, ipsum dolor sit amet
                        </ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Preferred Sports</KeyTypography>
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
                                            variant="outlined"
                                            key={sports}
                                            label={sports}
                                            sx={{ textTransform: "capitalize" }}
                                        />
                                    );
                                }
                            )}
                        </Box>
                    </Box>
                    <Box>
                        <KeyTypography>Email</KeyTypography>
                        <ValueTypography>hello_world@gmail.com</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Past Injury / Injuries</KeyTypography>
                        <ValueTypography>
                            Hello world I am not injured.
                        </ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Past Health Issues</KeyTypography>
                        <ValueTypography>
                            Hello world I don't have any health issue.
                        </ValueTypography>
                    </Box>
                </Box>
            </Paper>

            <SideDrawer open={open} setOpen={setOpen}>
                <SliderInnerContent />
            </SideDrawer>
        </Box>
    );
}

export default UserDetails;

const KeyTypography = ({ children }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font500)",
            textDecoration: "underline",
        }}
    >
        {children}
    </Typography>
);

const ValueTypography = ({ children }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font400)",
            fontSize: "0.9rem",
            // overflow: "hidden",
            // textOverflow: "ellipsis",
            // display: "-webkit-box",
            // WebkitLineClamp: "2",
            // WebkitBoxOrient: "vertical",
        }}
    >
        {children}
    </Typography>
);

const SliderInnerContent = () => {
    const {
        watch,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    const handleFormSubmit = (data: any) => {
        console.log(data);
    };

    const injuries = watch("injuries");
    const healthIssues = watch("healthIssues");

    return (
        <Stack
            component="form"
            sx={{ padding: "0 2rem 2rem", width: "100%" }}
            spacing={1}
            onSubmit={handleSubmit((data) => handleFormSubmit(data))}
        >
            <Typography
                variant="h4"
                sx={{
                    fontSize: "2rem",
                    fontWeight: "var(--font500)",
                    textDecoration: "underline",
                    marginBottom: "1rem",
                }}
            >
                Edit Details
            </Typography>
            <Stack spacing={4}>
                <Stack spacing={2} alignItems="center">
                    <Avatar
                        sx={{
                            width: "6rem",
                            height: "6rem",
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
                            helperText={errors?.injuriesDescription?.message}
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
                            isError={!!errors?.healthIssuesDescription?.message}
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
    );
};
