import { Controller } from "react-hook-form";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import useAutocomplete from "@mui/base/useAutocomplete";

import { InputWrapper, Label, Listbox, Root, StyledChips } from "./style";
import {
    TagProps,
    AutocompleteChipsContainerInterface,
} from "./AutocompleteChipsContainer";

export function Tag(props: TagProps) {
    const { label, onDelete, ...other } = props;
    return (
        <div {...other}>
            <span>{label}</span>
            <CloseIcon onClick={onDelete} />
        </div>
    );
}

const allSportsArray = ["basketball", "cricket", "boxing", "chess"];

function AutocompleteChipsContainer({
    label,
    control,
    clearErrors,
    registerWith,
}: AutocompleteChipsContainerInterface) {
    const {
        getRootProps,
        getInputLabelProps,
        getInputProps,
        getTagProps,
        getListboxProps,
        getOptionProps,
        groupedOptions,
        value,
        focused,
        setAnchorEl,
    } = useAutocomplete({
        id: "autocomplete-custom",
        defaultValue: [allSportsArray[0], allSportsArray[1], allSportsArray[2]],
        multiple: true,
        options: allSportsArray,
        getOptionLabel: (option) => option,
    });

    return (
        <Root>
            <div {...getRootProps()}>
                <Label {...getInputLabelProps()}>{label}</Label>
                <Controller
                    name={registerWith}
                    rules={{ required: "* Please choose a field" }}
                    control={control}
                    render={({ field }) => {
                        return (
                            <InputWrapper
                                {...field}
                                ref={setAnchorEl}
                                className={focused ? "focused" : ""}
                            >
                                {value.map((option: string, index: number) => (
                                    <StyledChips
                                        label={option}
                                        {...getTagProps({ index })}
                                    />
                                ))}
                                <input {...getInputProps()} />
                            </InputWrapper>
                        );
                    }}
                />
            </div>
            {groupedOptions.length > 0 ? (
                <Listbox {...getListboxProps()}>
                    {(groupedOptions as typeof allSportsArray).map(
                        (option, index) => (
                            <li {...getOptionProps({ option, index })}>
                                <span>{option}</span>
                                <CheckIcon fontSize="small" />
                            </li>
                        )
                    )}
                </Listbox>
            ) : null}
        </Root>
    );
}

export default AutocompleteChipsContainer;
