import { InputRadioInterface } from "./InputRadio";

function InputRadio({
    id,
    label,
    register,
    errorMsg,
    registerWith,
}: InputRadioInterface) {
    return (
        <div>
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
        </div>
    );
}

export default InputRadio;
