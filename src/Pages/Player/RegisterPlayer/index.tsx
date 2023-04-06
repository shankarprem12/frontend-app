import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { RegisterPlayerForm } from "./style";
import { SectionWrapper } from "../../../Style/style";
import { RegisterPlayerInterface } from "./RegisterPlayer";
import InputFile from "../../../Components/InputFile";
import InputRadio from "../../../Components/InputRadio";
import ButtonCustom from "../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../Components/InputTextAndEmail";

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
        formState: { errors, isSubmitSuccessful },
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
        if (isSubmitSuccessful) reset(defaultValues);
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
                <InputTextAndEmail
                    register={register}
                    errors={errors.playerFullName?.message || ""}
                    label="Full Name"
                    id="playerFullName"
                    errorMsg="* Please enter your name"
                    type="text"
                />
                <InputTextAndEmail
                    register={register}
                    errors={errors.playerEmail?.message || ""}
                    label="Email"
                    id="playerEmail"
                    errorMsg="* Please enter your email"
                    type="email"
                />
                <InputTextAndEmail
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
                    <InputRadio
                        register={register}
                        label="Aadhar Card"
                        id="playerPanCard"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                    <InputRadio
                        register={register}
                        label="Pan Card"
                        id="playerAadharCard"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                    <InputRadio
                        register={register}
                        label="DL"
                        id="playerDl"
                        registerWith="idProof.idProofName"
                        errorMsg="* Please select ID proof"
                    />
                </div>
                <InputFile
                    id="idProof"
                    errors={errors.idProof?.idProofName?.message || ""}
                    errorMsg="* ID proof is required"
                    register={register}
                    registerWith="idProof.idProofFile"
                    style={{ marginTop: "-12px" }}
                />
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
                <InputFile
                    id="injuries"
                    label="Past Injuries"
                    errors={errors.pastInjuries?.message || ""}
                    errorMsg="* This field is required"
                    register={register}
                    registerWith="pastInjuries"
                />
                {/****** PAST INJURIES ENDS ******/}

                {/****** HEALTH ISSUES ******/}
                <span>Health Issues</span>
                <div className="player_form_radio">
                    <InputRadio
                        register={register}
                        label="Yes"
                        id="playerHealthIssuesYes"
                        registerWith="healthIssues"
                        errorMsg="* This field is required"
                    />
                    <InputRadio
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
                <InputTextAndEmail
                    register={register}
                    errors={errors.goals?.message || ""}
                    label="Goals"
                    id="goals"
                    errorMsg="* This field is required"
                    type="text"
                />
                {/****** GOALS ENDS ******/}

                {/****** VACCINATION CERTIFICATE ******/}
                <InputFile
                    id="playerVaccinationCertificate"
                    label="Vaccination Certificate"
                    errors={errors.vaccinationCertificate?.message || ""}
                    errorMsg="* This field is required"
                    register={register}
                    registerWith="vaccinationCertificate"
                />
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
