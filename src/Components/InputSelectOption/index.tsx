import { StyledSelectDiv } from "./style";
import { SelectOptionInterface } from "./InputSelectOption";

function InputSelectOption({
    array,
    label,
    errors,
    errorMsg,
    register,
    registerWith,
}: SelectOptionInterface) {
    return (
        <StyledSelectDiv error={errors}>
            <label>{label}</label>
            <div>
                <select
                    {...register(registerWith, {
                        required: errorMsg,
                    })}
                >
                    <option disabled></option>
                    {label === "sports" ? (
                        array ? (
                            array.map((item: any) => (
                                <option
                                    key={item._id}
                                    id={item._id}
                                    value={item.name}
                                >
                                    {item.name}
                                </option>
                            ))
                        ) : (
                            <option>Loading...</option>
                        )
                    ) : (
                        array?.map((item: string) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))
                    )}
                </select>
                {errors && <p className="invalid_form_error">{errorMsg}</p>}
            </div>
        </StyledSelectDiv>
    );
}

export default InputSelectOption;
