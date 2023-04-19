import { StyledInputDiv } from "../../Style/style";
import { InputTextAndEmailInterface } from "./InputTextAndEmail";

function InputTextAndEmail({
    id,
    type,
    label,
    errors,
    register,
    errorMsg,
    placeholder,
}: InputTextAndEmailInterface) {
    return (
        <StyledInputDiv error={errors}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <div>
                <input
                    type={type}
                    id={id}
                    placeholder={placeholder}
                    {...register(id, {
                        required: errorMsg,
                        validate:
                            type === "email"
                                ? (value: string) =>
                                      /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
                                          value
                                      ) || "Please enter Valid Email !!"
                                : placeholder === "DD/MM/YYYY"
                                ? (value: string) =>
                                      /^(0[1-9]|[12][0-9]|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/.test(
                                          value
                                      ) || "Please enter in DD/MM/YYYY format"
                                : null,
                    })}
                />
                <p className="invalid_form_error">{errors}</p>
            </div>
        </StyledInputDiv>
    );
}

export default InputTextAndEmail;
