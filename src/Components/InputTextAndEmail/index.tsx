import { ChangeEvent } from "react";
import { StyledInputDiv } from "../../Style/style";
import { InputTextAndEmailInterface } from "./InputTextAndEmail";

function InputTextAndEmail({
    id,
    type,
    label,
    errors,
    register,
    errorMsg,
    className,
    textLength,
    placeholder,
}: InputTextAndEmailInterface) {
    return (
        // <StyledInputDiv error={errors} className={className}>
        //     <label className="label_for_input" htmlFor={id}>
        //         {label}
        //     </label>
        //     <div>
        //         {label === "What are your Past Injury / Injuries?" ||
        //         label === "Briefly describe your health issues" ? (
        //             <>
        //                 <textarea
        //                     id={id}
        //                     rows={6}
        //                     placeholder={placeholder}
        //                     {...register(id, {
        //                         required: errorMsg,
        //                         validate: (value: string) =>
        //                             /^[\w\W]{8,40}$/.test(value) ||
        //                             "* Minimum limit 8 letters and Maximum limit 40 letters",
        //                         onChange: (
        //                             e: ChangeEvent<HTMLInputElement>
        //                         ) => {
        //                             e.target.value =
        //                                 e.target.value.charAt(0).toUpperCase() +
        //                                 e.target.value.slice(1);
        //                         },
        //                     })}
        //                 />
        //                 <span>{textLength} / 40</span>
        //             </>
        //         ) : (
        //             <input
        //                 type={type}
        //                 id={id}
        //                 placeholder={placeholder}
        //                 {...register(id, {
        //                     required: errorMsg,
        //                     validate:
        //                         label === "Experience"
        //                             ? (value: string) =>
        //                                   /^\d+(\.\d)?$/.test(value) ||
        //                                   "* Experience must be a valid numbers"
        //                             : label === "monthly" ||
        //                               label === "quarterly" ||
        //                               label === "half yearly"
        //                             ? null
        //                             : label === "Account Number"
        //                             ? (value: string) =>
        //                                   /^[\w\W]{5,}$/.test(value) ||
        //                                   "* Account Number must have 5 digits"
        //                             : label === "IFSC Code"
        //                             ? (value: string) =>
        //                                   /^[\w\W]{11}$/.test(value) ||
        //                                   "* IFSC Code must have 11 digits"
        //                             : label === "Full Name"
        //                             ? (value: string) =>
        //                                   /^[\w\W]{8,}$/.test(value) ||
        //                                   "* Name must have atleast 8 letters"
        //                             : type === "email"
        //                             ? (value: string) =>
        //                                   /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
        //                                       value
        //                                   ) || "* Please enter Valid Email !!"
        //                             : placeholder === "DD/MM/YYYY" ||
        //                               label === "DOB"
        //                             ? (value: string) =>
        //                                   /^(0[1-9]|[12][0-9]|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/.test(
        //                                       value
        //                                   ) ||
        //                                   "* Please enter in DD/MM/YYYY format"
        //                             : label === "Batch Name" ||
        //                               label === "venue"
        //                             ? (value: string) =>
        //                                   /^[\w\W]{4,}$/.test(value) ||
        //                                   "* This field must have atleast 4 letters"
        //                             : null,
        //                 })}
        //             />
        //         )}

        //         <p className="invalid_form_error">{errors}</p>
        //     </div>
        // </StyledInputDiv>

        <StyledInputDiv error={errors} className={className}>
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
            <div>
                {label === "What are your Past Injury / Injuries?" ||
                label === "Briefly describe your health issues" ? (
                    <>
                        <textarea
                            id={id}
                            rows={6}
                            placeholder={placeholder}
                            {...register(id, {
                                required: errorMsg,
                                validate: (value: string) =>
                                    /^[\w\W]{8,40}$/.test(value) ||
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
                        {...register(id, {
                            required: errorMsg,
                            validate:
                                label === "Experience"
                                    ? (value: string) =>
                                          /^\d+(\.\d)?$/.test(value) ||
                                          "* Experience must be a valid numbers"
                                    : label === "monthly" ||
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
                                    : // : label === "Full Name"
                                    // ? (value: string) =>
                                    //       /^[\w\W]{8,}$/.test(value) ||
                                    //       "* Name must have atleast 8 letters"
                                    type === "email"
                                    ? (value: string) =>
                                          /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
                                              value
                                          ) || "* Please enter Valid Email !!"
                                    : placeholder === "DD/MM/YYYY" ||
                                      label === "DOB"
                                    ? (value: string) =>
                                          /^(0[1-9]|[12][0-9]|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/.test(
                                              value
                                          ) ||
                                          "* Please enter in DD/MM/YYYY format"
                                    : label === "Batch Name" ||
                                      label === "venue"
                                    ? (value: string) =>
                                          /^[\w\W]{4,}$/.test(value) ||
                                          "* This field must have atleast 4 letters"
                                    : null,
                        })}
                    />
                )}

                <p className="invalid_form_error">{errors}</p>
            </div>
        </StyledInputDiv>
    );
}

export default InputTextAndEmail;
