import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import {
    Box,
    Stack,
    Paper,
    Button,
    TextField,
    ButtonBase,
    Typography,
} from "@mui/material";
import { makeStyles } from "@material-ui/core";

import { borderRadius } from "../Layout/index";
import { AdminLoginInterface } from "./AdminLoginPage";
import { StyledForm, loginDiv, loginSectionStyle, paperStyle } from "./style";

const defaultValues: AdminLoginInterface = {
    email: "",
    password: "",
};

const text = "text";
const password = "password";
const emailRegex = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;

const useStyles: any = makeStyles({
    helperText: {
        fontSize: "10px",
        margin: "3px 0 0 0",
    },
});

function AdminLoginPage() {
    const {
        watch,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AdminLoginInterface>({ defaultValues });

    const classes = useStyles();
    const passwordText = watch("password");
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
                            <Controller
                                name="email"
                                control={control}
                                render={() => (
                                    <TextField
                                        fullWidth
                                        type="email"
                                        label="Email Address"
                                        error={
                                            !!errors?.email?.message || false
                                        }
                                        helperText={
                                            errors?.email?.message || ""
                                        }
                                        FormHelperTextProps={{
                                            classes: {
                                                root: classes.helperText,
                                            },
                                        }}
                                        {...register("email", {
                                            required: "* Email is required",
                                            validate: (value: string) =>
                                                emailRegex.test(value) ||
                                                "* Please enter Valid Email !!",
                                        })}
                                        InputProps={{
                                            style: {
                                                borderRadius,
                                                padding: 0,
                                                height: "50px",
                                            },
                                        }}
                                        sx={{
                                            height: "50px",
                                            marginBottom: !!errors?.email
                                                ?.message
                                                ? "10px"
                                                : 0,
                                        }}
                                    />
                                )}
                            />
                            <Controller
                                name="password"
                                control={control}
                                render={() => (
                                    <TextField
                                        fullWidth
                                        label="Password"
                                        type={inputType}
                                        error={
                                            !!errors?.password?.message || false
                                        }
                                        helperText={
                                            errors?.password?.message || ""
                                        }
                                        FormHelperTextProps={{
                                            classes: {
                                                root: classes.helperText,
                                            },
                                        }}
                                        {...register("password", {
                                            required: "* Password is required",
                                            validate: (value: string) =>
                                                /^[\w\W]{8,}$/.test(value) ||
                                                "* Password must have at least 8 letters",
                                        })}
                                        InputProps={{
                                            endAdornment:
                                                passwordText.length ? (
                                                    <ButtonBase
                                                        sx={{
                                                            borderRadius: "50%",
                                                            padding: "5px",
                                                        }}
                                                        onClick={handleToggle}
                                                    >
                                                        {visible ? (
                                                            <VisibilityIcon />
                                                        ) : (
                                                            <VisibilityOffIcon />
                                                        )}
                                                    </ButtonBase>
                                                ) : null,
                                            style: {
                                                borderRadius,
                                                padding: 0,
                                                height: "50px",
                                            },
                                        }}
                                        sx={{
                                            height: "50px",
                                        }}
                                    />
                                )}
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
