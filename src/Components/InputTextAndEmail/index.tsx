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
                            // label === "Pin Code"
                            //     ? (value: string) =>
                            //           /^[\w\W]{6}$/.test(value) ||
                            //           "* Pin Code must have 6 digits"
                            //     :
                            label === "monthly" ||
                            label === "quarterly" ||
                            label === "half yearly"
                                ? null
                                : label === "Account Number"
                                ? (value: string) =>
                                      /^[\w\W]{5,}$/.test(value) ||
                                      "* Account Number must have 5 digits"
                                : label === "IFSC Code"
                                ? (value: string) =>
                                      /^[\w\W]{11}$/.test(value) ||
                                      "* IFSC Code must have 11 digits"
                                : // type === "text"
                                // ? (value: string) =>
                                //       /^[\w\W]{8,}$/.test(value) ||
                                //       "* This field must have 8 letters"
                                // :
                                label === "Full Name"
                                ? (value: string) =>
                                      /^[\w\W]{8,}$/.test(value) ||
                                      "* Name must have atleast 8 letters"
                                :
                                type === "email"
                                ? (value: string) =>
                                      /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
                                          value
                                      ) || "* Please enter Valid Email !!"
                                : placeholder === "DD/MM/YYYY"
                                ? (value: string) =>
                                      /^(0[1-9]|[12][0-9]|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/.test(
                                          value
                                      ) || "* Please enter in DD/MM/YYYY format"
                                : null,
                    })}
                />
                <p className="invalid_form_error">{errors}</p>
            </div>
        </StyledInputDiv>
    );
}

export default InputTextAndEmail;
