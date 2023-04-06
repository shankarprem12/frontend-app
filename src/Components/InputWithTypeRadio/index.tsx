import { InputWithTypeRadioInterface } from "./InputWithTypeRadio";

function InputWithTypeRadio({
    id,
    label,
    register,
    errorMsg,
    registerWith,
}: InputWithTypeRadioInterface) {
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

export default InputWithTypeRadio;
