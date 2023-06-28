import { useEffect, useState } from "react";
import { Box, MenuItem, TextField } from "@mui/material";
import { InputTypeSelectInterface } from "./InputTypeSelect";

function InputTypeSelect({
    label,
    array,
    value,
    register,
    registerWith,
}: InputTypeSelectInterface) {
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
                inputProps={register(registerWith, { required: false })}
                sx={{
                    borderRadius: "12px !important",
                    fontStyle: valueName === "None" ? "italic" : "",
                }}
                onChange={(e) => setValueName(e.target.value)}
            >
                {array.map((option) => (
                    <MenuItem
                        key={option}
                        value={option}
                        sx={{
                            fontFamily: "var(--admin-font) !important",
                            fontStyle: option === "None" ? "italic" : "",
                        }}
                    >
                        {option}
                    </MenuItem>
                ))}
            </TextField>
        </Box>
    );
}

export default InputTypeSelect;
