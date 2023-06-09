import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";

import { AdminLoginInterface } from "./AdminLoginPage";
import { StyledButton, loginDiv, loginSectionStyle } from "./style";

const defaultValues: AdminLoginInterface = {
    email: "",
    password: "",
};

const text = "text";
const password = "password";
const emailRegex = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;

function AdminLoginPage() {
    const {
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AdminLoginInterface>({ defaultValues });

    const [visible, setVisible] = useState<boolean>(false);
    const [inputType, setInputType] = useState<string>(password);

    const handleToggle = () => {
        setVisible((prev) => !prev);
        setInputType((prev) => (prev === password ? text : password));
    };

    const handleFormSubmit = (data: AdminLoginInterface) => {
        console.log(data);
    };

    return (
        <Box component="section" sx={loginSectionStyle}>
            <Box sx={loginDiv}>
                <Stack spacing={1} sx={{ mb: 3 }}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: "2.5rem",
                            fontWeight: "var(--font400)",
                        }}
                    >
                        Login
                    </Typography>
                </Stack>
                <form
                    noValidate
                    onSubmit={handleSubmit((data) => handleFormSubmit(data))}
                >
                    <Stack spacing={3}>
                        <Controller
                            name="email"
                            control={control}
                            render={() => (
                                <TextField
                                    error={!!errors?.email?.message || false}
                                    fullWidth
                                    helperText={errors?.email?.message || ""}
                                    label="Email Address"
                                    type="email"
                                    {...register("email", {
                                        required: "* Email is required",
                                        validate: (value: string) =>
                                            emailRegex.test(value) ||
                                            "* Please enter Valid Email !!",
                                    })}
                                />
                            )}
                        />
                        <Controller
                            name="password"
                            control={control}
                            render={() => (
                                <TextField
                                    error={!!errors?.password?.message || false}
                                    fullWidth
                                    helperText={errors?.password?.message || ""}
                                    label="Password"
                                    type={inputType}
                                    {...register("password", {
                                        required: "* Password is required",
                                        validate: (value: string) =>
                                            /^[\w\W]{8,}$/.test(value) ||
                                            "* Password must have at least 8 letters",
                                    })}
                                    InputProps={{
                                        endAdornment: (
                                            <StyledButton
                                                type="button"
                                                onClick={handleToggle}
                                            >
                                                {visible ? (
                                                    <VisibilityIcon />
                                                ) : (
                                                    <VisibilityOffIcon />
                                                )}
                                            </StyledButton>
                                        ),
                                    }}
                                />
                            )}
                        />
                    </Stack>
                    <Button
                        fullWidth
                        size="large"
                        sx={{ mt: 3 }}
                        type="submit"
                        variant="contained"
                    >
                        Continue
                    </Button>
                </form>
            </Box>
        </Box>
    );
}

export default AdminLoginPage;
