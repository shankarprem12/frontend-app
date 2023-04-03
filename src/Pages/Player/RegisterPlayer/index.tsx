import { useForm } from "react-hook-form";
import { SectionWrapper } from "../../../Style/style";
import ButtonCustom from "../../../Components/ButtonCustom";
import { RegisterPlayerForm, StyledInputDiv } from "./style";

const defaultValues = {
    playerFullName: "",
    playerEmail: "",
    playerAddress: "",
    idProof: "",
    injuries: "",
    healthIssues: "",
    goals: "",
    vaccinationCertificate: "",
};

function RegisterPlayer() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ defaultValues });

    const onSubmit = (data: any) => {
        console.log("data", data);
        reset(defaultValues);
    };

    // console.log("errors", errors);

    return (
        <SectionWrapper>
            <RegisterPlayerForm
                onSubmit={handleSubmit((data) => onSubmit(data))}
            >
                <h2>Player Registration Form</h2>
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerFullName?.message}
                    label="Full Name"
                    id="playerFullName"
                    errorMsg="* Please enter your name"
                    type="text"
                />
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerEmail?.message}
                    label="Email"
                    id="playerEmail"
                    errorMsg="* Please enter your email"
                    type="email"
                />
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerAddress?.message}
                    label="Address"
                    id="playerAddress"
                    errorMsg="* Please enter your address"
                    type="text"
                />
                <div>
                    <label className="label_for_input" htmlFor="playerIdProof">
                        ID Proof
                    </label>
                    <input type="file" id="playerIdProof" />
                </div>
                <div className="player_form_radio id_proof_radio">
                    <InputWithTypeRadio
                        register={register}
                        label="Aadhar Card"
                        id="playerPanCard"
                        registerWith="idProof"
                        errorMsg="* ID proof is required"
                    />
                    <InputWithTypeRadio
                        register={register}
                        label="Pan Card"
                        id="playerAadharCard"
                        registerWith="idProof"
                        errorMsg="* ID proof is required"
                    />
                    <InputWithTypeRadio
                        register={register}
                        label="DL"
                        id="playerDl"
                        registerWith="idProof"
                        errorMsg="* ID proof is required"
                    />
                </div>
                <p className="invalid_form_error">{errors.idProof?.message}</p>
                <div>
                    <label className="label_for_input" htmlFor="injuries">
                        Past Injuries
                    </label>
                    <input type="file" id="injuries" />
                </div>
                <span>Health Issues</span>
                <div className="player_form_radio">
                    <InputWithTypeRadio
                        register={register}
                        label="Yes"
                        id="playerHealthIssuesYes"
                        registerWith="healthIssues"
                        errorMsg="* This field is required"
                    />
                    <InputWithTypeRadio
                        register={register}
                        label="No"
                        id="playerHealthIssuesNo"
                        registerWith="healthIssues"
                        errorMsg="* This field is required"
                    />
                    <p className="invalid_form_error">
                        {errors.healthIssues?.message}
                    </p>
                </div>
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.goals?.message}
                    label="Goals"
                    id="goals"
                    errorMsg="* This field is required"
                    type="text"
                />
                <div>
                    <label
                        className="label_for_input"
                        htmlFor="playerVaccinationCertificate"
                    >
                        Vaccination Certificate
                    </label>
                    <input type="file" id="playerVaccinationCertificate" />
                </div>
                <ButtonCustom
                    type="submit"
                    name="continue"
                    padding="8px"
                    disabled={false}
                    applyWidth={false}
                    fontSize="14px"
                />
            </RegisterPlayerForm>
        </SectionWrapper>
    );
}
export default RegisterPlayer;

function InputWithTypeTextAndEmail({
    id,
    type,
    label,
    errors,
    register,
    errorMsg,
}: any) {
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
            <p className="invalid_form_error">{errors ? errors : null}</p>
        </StyledInputDiv>
    );
}

function InputWithTypeRadio({
    id,
    label,
    register,
    errorMsg,
    registerWith,
}: any) {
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
