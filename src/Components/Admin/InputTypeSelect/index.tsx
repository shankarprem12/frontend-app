import { useState } from "react";
import {
    Box,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    SelectChangeEvent,
} from "@mui/material";
import { borderRadius } from "../../../Pages/Admin/Layout";

function InputTypeSelect({ array, label }: any) {
    const [selectValue, setSelectValue] = useState<string>("");

    const handleChange = (event: SelectChangeEvent) => {
        setSelectValue(event.target.value as string);
    };

    return (
        <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">{label}</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectValue}
                    label={label}
                    onChange={handleChange}
                    sx={{ borderRadius }}
                >
                    {array.map((items: string, index: number) => (
                        <MenuItem
                            key={index}
                            value={items}
                            sx={{ fontFamily: "var(--admin-font) !important" }}
                        >
                            {items}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
    );
}

export default InputTypeSelect;
