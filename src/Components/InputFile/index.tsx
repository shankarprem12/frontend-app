import { StyledInputDiv } from "../../Style/style";
import { InputFileInterface } from "./InputWithTypeFile";

function InputWithTypeFile({
    id,
    label,
    style,
    errors,
    errorMsg,
    register,
    registerWith,
}: InputFileInterface) {
    return (
        <StyledInputDiv error={errors} style={id === "idProof" ? style : {}}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <input
                id={id}
                type="file"
                accept=".pdf"
                {...register(registerWith, {
                    required: errorMsg,
                })}
            />
            {id === "idProof" ? null : (
                <p className="invalid_form_error">{errors}</p>
            )}
        </StyledInputDiv>
    );
}

export default InputWithTypeFile;
