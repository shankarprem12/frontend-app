import { SelectOptionInterface } from "./InputSelectOption";
import selectArrowDown from "../../Assets/selectArrowDown.svg";
import { StyledSelectDev } from "./style";

function InputSelectOption({
    array,
    errors,
    label,
    register,
    errorMsg,
    registerWith,
}: SelectOptionInterface) {
    return (
        <StyledSelectDev error={errors}>
            <label>{label}</label>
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
            <img src={selectArrowDown} alt="arrow" />
            {errors && <p className="invalid_form_error">{errorMsg}</p>}
        </StyledSelectDev>
    );
}

export default InputSelectOption;
