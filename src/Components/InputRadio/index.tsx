import { InputRadioInterface } from "./InputRadio";
import { InputRadioDiv } from "./style";

function InputRadio({
    id,
    label,
    register,
    errorMsg,
    registerWith,
}: InputRadioInterface) {
    return (
        <InputRadioDiv>
            <label className="label_for_radio" htmlFor={id}>
                {label}
            </label>
            <input
                type="radio"
                id={id}
                value={label}
                {...register(registerWith, {
                    required: errorMsg,
                })}
            />
        </InputRadioDiv>
    );
}

export default InputRadio;
