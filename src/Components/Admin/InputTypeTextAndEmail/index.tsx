import { useState } from "react";
import { Controller } from "react-hook-form";

import { ButtonBase, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { InputStyledDiv } from "./style";
import { useStyles } from "../../../Style/Theme";
import { borderRadius } from "../../../Pages/Admin/Layout";
import {
    emailRegex,
    passwordRegex,
    min8Max40LetterRegex,
    dobRegex,
} from "../../../utils/Regex";
import { AdminInputTypeWithTextAndEmail } from "./InputTypeTextAndEmail";

const text = "text";
const email = "email";
const password = "password";
const playerGoalsHelper = "Tell us what do you want to achieve?";

const inputTypeTextAndEmailStyle = {
    borderRadius,
    padding: 0,
    height: "50px",
};

function InputTypeTextAndEmail({
    type,
    label,
    watch,
    isError,
    control,
    register,
    fullWidth,
    helperText,
    isRequired,
    registerWith,
    isElementTextArea,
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
        <InputStyledDiv>
            <Controller
                name={registerWith}
                control={control}
                render={() => {
                    if (isElementTextArea) {
                        return (
                            <TextField
                                multiline
                                rows={5.5}
                                fullWidth={fullWidth ? fullWidth : true}
                                type={type}
                                label={label}
                                error={isError || false}
                                variant="outlined"
                                helperText={helperText}
                                FormHelperTextProps={{
                                    classes: {
                                        root: classes.helperText,
                                    },
                                }}
                                {...register(registerWith, {
                                    required: `* This field is required`,
                                    validate: (value: string) =>
                                        min8Max40LetterRegex.test(value) ||
                                        "*  Minimum limit 8 letters and Maximum limit 40 letters",
                                })}
                                InputProps={{
                                    style: {
                                        borderRadius,
                                        padding: 15,
                                        height: "150px",
                                    },
                                }}
                                sx={{
                                    height: "150px",
                                }}
                            />
                        );
                    } else {
                        return (
                            <TextField
                                fullWidth={fullWidth ? fullWidth : true}
                                type={type === password ? inputType : type}
                                label={label}
                                error={isError || false}
                                variant="outlined"
                                helperText={
                                    helperText
                                        ? helperText
                                        : label === "Goals"
                                        ? playerGoalsHelper
                                        : ""
                                }
                                // helperText={
                                //     label === "Goals" ? playerGoalsHelper : ""
                                // }
                                FormHelperTextProps={{
                                    classes: {
                                        root: classes.helperText,
                                    },
                                }}
                                {...register(registerWith, {
                                    required: isRequired
                                        ? `* ${label} is required`
                                        : false,
                                    validate:
                                        type === email
                                            ? (value: string) =>
                                                  emailRegex.test(value) ||
                                                  "* Please enter a Valid Email !!"
                                            : type === password
                                            ? (value: string) =>
                                                  passwordRegex.test(value) ||
                                                  "* Password must have at least 8 letters"
                                            : label === "Date of birth"
                                            ? (value: string) =>
                                                  dobRegex.test(value) ||
                                                  "* Please enter in DD/MM/YYYY format"
                                            : null,
                                })}
                                InputProps={{
                                    style: inputTypeTextAndEmailStyle,
                                    endAdornment: passwordText?.length ? (
                                        <ButtonBase
                                            sx={{
                                                borderRadius: "50%",
                                                padding: "5px",
                                                marginRight: "10px",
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
                        );
                    }
                }}
            />
        </InputStyledDiv>
    );
}

export default InputTypeTextAndEmail;
