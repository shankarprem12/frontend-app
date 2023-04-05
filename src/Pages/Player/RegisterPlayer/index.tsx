import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper, StyledInputDiv } from "../../../Style/style";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputWithTypeRadio from "../../../Components/InputWithTypeRadio";
import InputWithTypeTextAndEmail from "../../../Components/InputWithTypeTextAndEmail";
import { RegisterPlayerInterface } from "./RegisterPlayer";

const defaultValues: RegisterPlayerInterface = {
    playerFullName: "",
    playerEmail: "",
    playerAddress: "",
    idProof: {
        idProofName: "",
        idProofFile: null,
    },
    pastInjuries: null,
    healthIssues: "",
    goals: "",
    vaccinationCertificate: null,
};

function RegisterPlayer() {
    const {
        register,
        handleSubmit,
        reset,
        formState,
        formState : { errors, isSubmitSuccessful },
    } = useForm<RegisterPlayerInterface>({ defaultValues });

    const onSubmit = async (data: RegisterPlayerInterface) => {
        try {
            console.log("data", data);
            const request = await fetch(
                "https://jsonplaceholder.typicode.com/users",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );
            if (!request.ok) throw Error("some error occured !");
            const dataNew = await request.json();
            console.log("dataNew", dataNew);
        } catch (error) {
            console.error("server error", error);
        }
    };

    useEffect(() => {
        // if (isSubmitSuccessful) reset(defaultValues);
    }, [isSubmitSuccessful, formState]);

    return (
        <SectionWrapper>
            <RegisterPlayerForm
                onSubmit={handleSubmit((data: RegisterPlayerInterface) =>
                    onSubmit(data)
                )}
            >
                <h2>Player Registration Form</h2>
                {/****** NAME, E-MAIL, ADDRESS ******/}
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerFullName?.message || ""}
                    label="Full Name"
                    id="playerFullName"
                    errorMsg="* Please enter your name"
                    type="text"
                />
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerEmail?.message || ""}
                    label="Email"
                    id="playerEmail"
                    errorMsg="* Please enter your email"
                    type="email"
                />
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.playerAddress?.message || ""}
                    label="Address"
                    id="playerAddress"
                    errorMsg="* Please enter your address"
                    type="text"
                />
                {/****** NAME, E-MAIL, ADDRESS ENDS ******/}

                {/****** ID PROOF AADHAR-CARD, PAN-CARD, DRIVING-LICENSE ******/}
                <label className="label_for_input" htmlFor="idProof">
                    ID Proof
                </label>
                <div className="player_form_radio id_proof_radio">
                    <InputWithTypeRadio
                        register={register}
                        label="Aadhar Card"
                        id="playerPanCard"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                    <InputWithTypeRadio
                        register={register}
                        label="Pan Card"
                        id="playerAadharCard"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                    <InputWithTypeRadio
                        register={register}
                        label="DL"
                        id="playerDl"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                </div>
                <StyledInputDiv
                    error={errors.idProof?.idProofName?.message || ""}
                    style={{ marginTop: "-12px" }}
                >
                    <input
                        type="file"
                        id="idProof"
                        accept=".pdf"
                        {...register("idProof.idProofFile", {
                            required: "* ID proof is required",
                        })}
                    />
                </StyledInputDiv>
                <p
                    style={{ display: errors.idProof ? "block" : "none" }}
                    className="invalid_form_error"
                >
                    {errors.idProof?.idProofName
                        ? errors.idProof?.idProofName?.message
                        : errors.idProof?.idProofFile?.message}
                </p>
                {/****** ID PROOF AADHAR-CARD, PAN-CARD, DRIVING-LICENSE SECTION ENDS ******/}

                {/****** PAST INJURIES ******/}
                <StyledInputDiv error={errors.pastInjuries?.message || ""}>
                    <label className="label_for_input" htmlFor="injuries">
                        Past Injuries
                    </label>
                    <input
                        type="file"
                        id="injuries"
                        accept=".pdf"
                        {...register("pastInjuries", {
                            required: "* This field is required",
                        })}
                    />
                    <p className="invalid_form_error">
                        {errors.pastInjuries?.message}
                    </p>
                </StyledInputDiv>
                {/****** PAST INJURIES ENDS ******/}

                {/****** HEALTH ISSUES ******/}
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
                {/****** HEALTH ISSUES ENDS ******/}

                {/****** GOALS ******/}
                <InputWithTypeTextAndEmail
                    register={register}
                    errors={errors.goals?.message || ""}
                    label="Goals"
                    id="goals"
                    errorMsg="* This field is required"
                    type="text"
                />
                {/****** GOALS ENDS ******/}

                {/****** VACCINATION CERTIFICATE ******/}
                <StyledInputDiv
                    error={errors.vaccinationCertificate?.message || ""}
                >
                    <label
                        className="label_for_input"
                        htmlFor="playerVaccinationCertificate"
                    >
                        Vaccination Certificate
                    </label>
                    <input
                        type="file"
                        accept=".pdf"
                        id="playerVaccinationCertificate"
                        {...register("vaccinationCertificate", {
                            required: "* This field is required",
                        })}
                    />
                    <p className="invalid_form_error">
                        {errors.vaccinationCertificate?.message}
                    </p>
                </StyledInputDiv>
                {/****** VACCINATION CERTIFICATE ENDS ******/}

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
