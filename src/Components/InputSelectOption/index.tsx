import { SelectOptionInterface } from "./InputSelectOption";
import { StyledSelectDiv } from "./style";

function InputSelectOption({
    array,
    errors,
    label,
    register,
    errorMsg,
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
                    {array.map((item: string) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
                {errors && <p className="invalid_form_error">{errorMsg}</p>}
            </div>
        </StyledSelectDiv>
    );
}

export default InputSelectOption;
