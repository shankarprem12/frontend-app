import { StyledInputDiv } from "../../Style/style";
import { InputWithTypeTextAndEmailInterface } from "./InputWithTypeTextAndEmail";

function InputWithTypeTextAndEmail({
    id,
    type,
    label,
    errors,
    register,
    errorMsg,
}: InputWithTypeTextAndEmailInterface) {
    return (
        <StyledInputDiv error={errors}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <input
                type={type}
                id={id}
                {...register(id, {
                    required: errorMsg,
                    validate:
                        type === "email"
                            ? (value: string) =>
                                  /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
                                      value
                                  ) || "Please enter Valid Email !!"
                            : null,
                })}
            />
            <p className="invalid_form_error">{errors}</p>
        </StyledInputDiv>
    );
}

export default InputWithTypeTextAndEmail;
