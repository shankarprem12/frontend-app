import { useForm } from "react-hook-form";
import { Box, Stack, Paper, Button, Typography } from "@mui/material";

import { borderRadius } from "../Layout/index";
import { AdminLoginInterface } from "./AdminLoginPage";
import { StyledForm, loginDiv, loginSectionStyle, paperStyle } from "./style";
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

    const handleFormSubmit = (data: AdminLoginInterface) => {
        console.log(data);
    };

    return (
        <Box component="section" sx={loginSectionStyle}>
            <Paper elevation={2} sx={paperStyle}>
                <Box sx={loginDiv}>
                    <Stack spacing={1} sx={{ mb: 3 }}>
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: "2.5rem",
                                fontWeight: "var(--font500)",
                            }}
                        >
                            Login
                        </Typography>
                    </Stack>
                    <StyledForm
                        noValidate
                        onSubmit={handleSubmit((data) =>
                            handleFormSubmit(data)
                        )}
                    >
                        <Stack spacing={3}>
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
                            sx={{
                                mt: 3,
                                borderRadius,
                                marginTop: !!errors?.password?.message
                                    ? "2.5rem"
                                    : "2rem",
                                textTransform: "capitalize",
                            }}
                        >
                            Continue
                        </Button>
                    </StyledForm>
                </Box>
            </Paper>
        </Box>
    );
}

export default AdminLoginPage;
