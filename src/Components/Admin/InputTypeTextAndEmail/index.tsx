import { useState } from "react";
import { Controller } from "react-hook-form";

import { makeStyles } from "@material-ui/core";
import { ButtonBase, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { borderRadius } from "../../../Pages/Admin/Layout";
import { AdminInputTypeWithTextAndEmail } from "./InputTypeTextAndEmail";

const text = "text";
const email = "email";
const password = "password";
const passwordRegex = /^[\w\W]{8,}$/;
const emailRegex = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;

const useStyles: any = makeStyles({
    helperText: {
        fontSize: "10px",
        margin: "3px 0 0 0",
    },
});

function InputTypeTextAndEmail({
    type,
    label,
    watch,
    isError,
    control,
    register,
    fullWidth,
    helperText,
    registerWith,
}: AdminInputTypeWithTextAndEmail) {
    const classes = useStyles();
    const passwordText = watch && watch(password);

    const [visible, setVisible] = useState<boolean>(false);
    const [inputType, setInputType] = useState<string>(password);

    const handleToggle = () => {
        setVisible((prev) => !prev);
        setInputType((prev) => (prev === password ? text : password));
    };

    return (
        <Controller
            name={registerWith}
            control={control}
            render={() => (
                <TextField
                    fullWidth={fullWidth ? fullWidth : true}
                    type={type === password ? inputType : type}
                    label={label}
                    error={isError || false}
                    helperText={helperText || ""}
                    FormHelperTextProps={{
                        classes: {
                            root: classes.helperText,
                        },
                    }}
                    {...register(registerWith, {
                        required: `* ${label} is required`,
                        validate:
                            type === email
                                ? (value: string) =>
                                      emailRegex.test(value) ||
                                      "* Please enter Valid Email !!"
                                : type === password
                                ? (value: string) =>
                                      passwordRegex.test(value) ||
                                      "* Password must have at least 8 letters"
                                : null,
                    })}
                    InputProps={{
                        style: {
                            borderRadius,
                            padding: 0,
                            height: "50px",
                        },
                        endAdornment: passwordText?.length ? (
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
                    }}
                    sx={{
                        height: "50px",
                        marginBottom: isError ? "10px" : 0,
                    }}
                />
            )}
        />
    );
}

export default InputTypeTextAndEmail;
