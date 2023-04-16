import { StyledInputDiv } from "../../Style/style";
import { InputFileInterface } from "./InputWithTypeFile";
import { FileInput } from "./style";

function InputWithTypeFile({
    id,
    label,
    errors,
    errorMsg,
    register,
    registerWith,
}: InputFileInterface) {
    return (
        <StyledInputDiv error={errors}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <FileInput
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
