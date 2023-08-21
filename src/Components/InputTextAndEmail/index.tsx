import { ChangeEvent } from "react";
import { StyledInputDiv } from "../../Style/style";
import { InputTextAndEmailInterface } from "./InputTextAndEmail";
import {
    dobRegex,
    ifscRegex,
    emailRegex,
    UpiIdRegex,
    accountNoRegex,
    experienceRegex,
    min4LettersRegex,
    min8Max40LetterRegex,
} from "../../utils/Regex";

const injuryLabel = "What are your Past Injury / Injuries?";
const healthIssueLabel = "Briefly describe your health issues";

function InputTextAndEmail({
    id,
    type,
    label,
    errors,
    register,
    errorMsg,
    className,
    isRequired,
    textLength,
    placeholder,
}: // makeFieldDisable,
InputTextAndEmailInterface) {
    return (
        <StyledInputDiv error={errors} className={className}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <div>
                {label === injuryLabel || label === healthIssueLabel ? (
                    <>
                        <textarea
                            id={id}
                            rows={6}
                            placeholder={placeholder}
                            {...register(id, {
                                required: errorMsg,
                                validate: (value: string) =>
                                    min8Max40LetterRegex.test(value) ||
                                    "* Minimum limit 8 letters and Maximum limit 40 letters",
                                onChange: (
                                    e: ChangeEvent<HTMLInputElement>
                                ) => {
                                    e.target.value =
                                        e.target.value.charAt(0).toUpperCase() +
                                        e.target.value.slice(1);
                                },
                            })}
                        />
                        <span>{textLength} / 40</span>
                    </>
                ) : (
                    <input
                        type={type}
                        id={id}
                        placeholder={placeholder}
                        // disabled={makeFieldDisable || false}
                        {...register(id, {
                            required: isRequired ? errorMsg : false,
                            validate:
                                label === "Experience"
                                    ? (value: string) =>
                                          experienceRegex.test(value) ||
                                          "* Experience must be a valid numbers"
                                    : label === "monthly" ||
                                      label === "quarterly" ||
                                      label === "half yearly"
                                    ? null
                                    : isRequired && label === "Account Number"
                                    ? (value: string) =>
                                          accountNoRegex.test(value) ||
                                          "* Account Number must have 9 to 18 digits"
                                    : isRequired && label === "IFSC Code"
                                    ? (value: string) =>
                                          ifscRegex.test(value) ||
                                          "* Please enter valid IFSC code with 11 digits"
                                    : type === "email"
                                    ? (value: string) =>
                                          emailRegex.test(value) ||
                                          "* Please enter Valid Email"
                                    : placeholder === "DD/MM/YYYY" ||
                                      label === "DOB"
                                    ? (value: string) =>
                                          dobRegex.test(value) ||
                                          "* Please enter in DD/MM/YYYY format"
                                    : label === "venue"
                                    ? (value: string) =>
                                          min4LettersRegex.test(value) ||
                                          "* This field must have at least 4 letters"
                                    : isRequired && label === "UPI ID"
                                    ? (value: string) =>
                                          UpiIdRegex.test(value) ||
                                          "* Please enter valid UPI ID"
                                    : null,
                        })}
                        style={{
                            textTransform:
                                label === "IFSC Code" ? "uppercase" : "",
                        }}
                    />
                )}

                <p className="invalid_form_error">{errors}</p>
            </div>
        </StyledInputDiv>
    );
}

export default InputTextAndEmail;
