import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Box, Stack, Paper, Button, Typography } from "@mui/material";

import {
    openSnackbarFunction,
    setUserAuthDetailsInLocalStorage,
} from "../../../global";
import {
    storeUserType,
    storeUserAccessToken,
} from "../../../Redux/Slices/AuthSlice";
import Urls from "../../../utils/Urls";
import { borderRadius } from "../Layout/index";
import mainLogo from "../../../Assets/mainLogo.webp";
import { AdminLoginInterface } from "./AdminLoginPage";
import adminLogo from "../../../Assets/adminLoginLogo.webp";
import { useUserSignUpAndLoginMutation } from "../../../Redux/Api/api";
import {
    loginDiv,
    StyledForm,
    paperStyle,
    NavarLogoImg,
    loginSectionStyle,
} from "./style";
import InputTypeTextAndEmail from "../../../Components/Admin/InputTypeTextAndEmail";

const defaultValues: AdminLoginInterface = {
    email: "",
    password: "",
};

const password = "password";
const email = "email";

function AdminLoginPage() {
    const {
        watch,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AdminLoginInterface>({ defaultValues });

    const dispatch = useDispatch();
    const [userSignUpAndLogin, { isLoading }] = useUserSignUpAndLoginMutation();

    const handleFormSubmit = async (data: AdminLoginInterface) => {
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.AUTH}`,
            body: data,
        };
        try {
            const response: any = await userSignUpAndLogin(reqObject).unwrap();
            if (response.success) {
                dispatch(storeUserAccessToken(response.data.accessToken));
                dispatch(storeUserType(response.data.role));
                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                setUserAuthDetailsInLocalStorage(
                    "userid",
                    response.data.userid
                );
                openSnackbarFunction(dispatch, "Login successful", "success");
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error.data.message).concat(", Please try logging in"),
                "error"
            );
        }
    };

    return (
        <Box sx={{ position: "relative" }}>
            <NavarLogoImg src={mainLogo} />
            <Box component="section" sx={loginSectionStyle}>
                <Paper elevation={2} sx={paperStyle}>
                    <Box sx={loginDiv}>
                        <Stack spacing={1} sx={{ mb: 3 }} alignItems="center">
                            <Stack width="4.1rem" sx={{ mb: 3 }}>
                                <img src={adminLogo} />
                            </Stack>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: "1.75rem",
                                    fontWeight: "var(--font600)",
                                }}
                            >
                                Admin Login
                            </Typography>
                        </Stack>
                        <StyledForm
                            noValidate
                            onSubmit={handleSubmit((data) =>
                                handleFormSubmit(data)
                            )}
                        >
                            <Stack spacing={2}>
                                <InputTypeTextAndEmail
                                    type={email}
                                    registerWith={email}
                                    label="Email Address"
                                    control={control}
                                    register={register}
                                    isError={!!errors?.email?.message}
                                    helperText={errors?.email?.message}
                                />
                                <InputTypeTextAndEmail
                                    type={password}
                                    label="Password"
                                    registerWith={password}
                                    watch={watch}
                                    control={control}
                                    register={register}
                                    isError={!!errors?.password?.message}
                                    helperText={errors?.password?.message}
                                />
                            </Stack>
                            <Button
                                fullWidth
                                disableElevation
                                size="large"
                                type="submit"
                                variant="contained"
                                disabled={isLoading}
                                sx={{
                                    mt: 4,
                                    borderRadius,
                                    marginTop: !!errors?.password?.message
                                        ? "2.5rem"
                                        : "3rem",
                                    textTransform: "capitalize",
                                    backgroundColor: "var(--color-primary)",
                                }}
                            >
                                {isLoading ? "Logging in..." : "CONTINUE"}
                            </Button>
                        </StyledForm>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}

export default AdminLoginPage;
