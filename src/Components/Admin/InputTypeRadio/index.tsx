import { Controller } from "react-hook-form";
import { FormLabel, RadioGroup, FormControl } from "@mui/material";
import { AdminInputTypeRadioInterface } from "./InputTypeRadio";

function InputTypeRadio({
    label,
    control,
    children,
    registerWith,
}: AdminInputTypeRadioInterface) {
    return (
        <FormControl>
            <FormLabel
                id={`${label}-radio-buttons-group`}
                sx={{ textTransform: "capitalize" }}
            >
                {label}
            </FormLabel>
            <Controller
                name={registerWith}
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
        </FormControl>
    );
}

export default InputTypeRadio;
