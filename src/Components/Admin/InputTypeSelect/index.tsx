import { useEffect, useState } from "react";
import { Box, MenuItem, TextField } from "@mui/material";
import { useStyles } from "../../../Style/Theme";
import { InputTypeSelectInterface } from "./InputTypeSelect";

function InputTypeSelect({
    label,
    error,
    array,
    value,
    register,
    errorMsg,
    registerWith,
}: InputTypeSelectInterface) {
    const classes = useStyles();
    const [valueName, setValueName] = useState<string>("");

    useEffect(() => {
        if (value) {
            setValueName(value);
        }
    }, []);

    return (
        <Box
            sx={{
                minWidth: 120,
                "& .css-ih3dyp-MuiInputBase-root-MuiOutlinedInput-root": {
                    borderRadius: "12px",
                },
            }}
        >
            <TextField
                select
                fullWidth
                label={label}
                value={valueName}
                inputProps={register(registerWith, {
                    // required: errorMsg,
                    required: false,
                })}
                error={!!error}
                helperText={error}
                sx={{ borderRadius: "12px !important" }}
                FormHelperTextProps={{
                    classes: {
                        root: classes.helperText,
                    },
                }}
                onChange={(e) => setValueName(e.target.value)}
            >
                {array.map((option) => (
                    <MenuItem
                        key={option}
                        value={option}
                        sx={{ fontFamily: "var(--admin-font) !important" }}
                    >
                        {option}
                    </MenuItem>
                ))}
            </TextField>
        </Box>
    );
}

export default InputTypeSelect;
