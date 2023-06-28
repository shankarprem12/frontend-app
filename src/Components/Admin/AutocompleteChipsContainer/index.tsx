import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
import { Autocomplete, TextField, FormHelperText } from "@mui/material";

import { Root } from "./style";
import { AutocompleteChipsContainerInterface } from "./AutocompleteChipsContainer";

function AutocompleteChipsContainer({
    label,
    error,
    control,
    trigger,
    errorMsg,
    listArray,
    isRequired,
    clearErrors,
    registerWith,
    defaultValues,
    storeArrayInRedux,
}: AutocompleteChipsContainerInterface) {
    const dispatch = useDispatch();
    const [selectedValueArray, setSelectedValueArray] = useState<any[]>([]);
    const isLabelTrainingLocation = label === "Training Locaitons";

    useEffect(() => {
        if (trigger && clearErrors) {
            if (!selectedValueArray?.length && isRequired) {
                trigger(registerWith);
            } else {
                clearErrors(registerWith);
            }
            dispatch(storeArrayInRedux(selectedValueArray));
        }

        return () => dispatch(storeArrayInRedux([]));
    }, [selectedValueArray?.length]);

    useEffect(() => {
        if (defaultValues?.length) {
            setSelectedValueArray(defaultValues);
        }

        return () => setSelectedValueArray([]);
    }, []);

    return (
        <Root>
            <Controller
                name={registerWith}
                rules={{
                    required:
                        selectedValueArray?.length && isRequired
                            ? false
                            : isLabelTrainingLocation
                            ? false
                            : errorMsg,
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
                            value={selectedValueArray}
                            onChange={(event, sport: any) => {
                                setSelectedValueArray(sport);
                            }}
                            isOptionEqualToValue={(option, value) =>
                                option.name
                                    ? option.name === value.name
                                    : option.title === value.title
                            }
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
