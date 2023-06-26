import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
import { Autocomplete, TextField, FormHelperText } from "@mui/material";

import { Root } from "./style";
import { AutocompleteChipsContainerInterface } from "./AutocompleteChipsContainer";
import { storePlayerPreferredSportsArray } from "../../../Redux/Slices/AdminSlice";

function AutocompleteChipsContainer({
    label,
    error,
    control,
    trigger,
    errorMsg,
    listArray,
    clearErrors,
    registerWith,
}: AutocompleteChipsContainerInterface) {
    const dispatch = useDispatch();
    const [selectedValueArray, setSelectedValueArray] = useState<any[]>([]);

    useEffect(() => {
        if (!selectedValueArray.length && !!error) {
            trigger(registerWith);
        } else {
            clearErrors(registerWith);
        }
        dispatch(storePlayerPreferredSportsArray(selectedValueArray));
    }, [selectedValueArray.length]);

    return (
        <Root>
            <Controller
                name={registerWith}
                rules={{
                    required: selectedValueArray.length ? false : errorMsg,
                }}
                control={control}
                render={() => {
                    return (
                        <Autocomplete
                            multiple
                            options={listArray}
                            getOptionLabel={(option) =>
                                option.name || option.title
                            }
                            defaultValue={undefined}
                            onChange={(event, sport: any) => {
                                setSelectedValueArray(sport);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label={label}
                                    placeholder="Sports"
                                    error={!!error}
                                />
                            )}
                        />
                    );
                }}
            />
            <FormHelperText sx={{ color: "var(--admin-mui-error)" }}>
                {error}
            </FormHelperText>
        </Root>
    );
}

export default AutocompleteChipsContainer;
