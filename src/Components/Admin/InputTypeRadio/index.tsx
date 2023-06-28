import { Controller } from "react-hook-form";
import {
    FormLabel,
    RadioGroup,
    FormControl,
    FormHelperText,
} from "@mui/material";
import { AdminInputTypeRadioInterface } from "./InputTypeRadio";

function InputTypeRadio({
    label,
    // isError,
    control,
    children,
    // helperText,
    registerWith,
}: AdminInputTypeRadioInterface) {
    return (
        <FormControl>
            <FormLabel
                id={`${label}-radio-buttons-group`}
                sx={{
                    textTransform: "capitalize",
                    // color: isError ? "var(--admin-mui-error)" : "",
                }}
            >
                {label}
            </FormLabel>
            <Controller
                name={registerWith}
                // rules={{ required: "* Please choose a field" }}
                rules={{ required: false }}
                control={control}
                render={({ field }) => {
                    return (
                        <RadioGroup
                            {...field}
                            aria-labelledby={`${label}-radio-group`}
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "flex-start",
                                gap: "0.8rem",
                                paddingLeft: "9px",

                                "& > *": {
                                    "& > span:first-of-type": {
                                        padding: "0 3px 0 0",
                                        // color: isError
                                        //     ? "var(--admin-mui-error)"
                                        //     : "",
                                    },

                                    "& .MuiSvgIcon-root": {
                                        width: "16px",
                                    },
                                },

                                "& span": {
                                    fontSize: "0.9rem",
                                },
                            }}
                        >
                            {children}
                        </RadioGroup>
                    );
                }}
            />
            {/* <FormHelperText
                sx={{ color: "var(--admin-mui-error)", margin: "-7px 0 0 0" }}
            >
                {helperText}
            </FormHelperText> */}
        </FormControl>
    );
}

export default InputTypeRadio;
