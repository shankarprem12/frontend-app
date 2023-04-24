import { useForm } from "react-hook-form";
import { KycDetailsSection } from "./style";
import { KycCoachInterface } from "./KycDetailsCoach";

import InputRadio from "../../../../../Components/InputRadio";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputWithTypeFile from "../../../../../Components/InputWithTypeFile";
import InputSelectOption from "../../../../../Components/InputSelectOption";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";

const defaultValues: KycCoachInterface = {
    coachAccountNumber: "",
    coachBankName: "",
    coachIfscCode: "",
    coachUpiId: "",
    coachIdProof: {
        idProofName: "",
        idProofFile: null,
    },
    coachPanCard: null,
    coachVaccinationCertificate: null,
};

const sportsArray = ["Athletics", "Badminton", "Cricket", "Hockey"];

function KycDetailsCoach() {
    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<KycCoachInterface>({ defaultValues });

    const onSubmit = (data: KycCoachInterface) => {
        console.log("data", data);
    };

    return (
        <KycDetailsSection>
            <div>
                <form
                    onSubmit={handleSubmit((data: KycCoachInterface) =>
                        onSubmit(data)
                    )}
                >
                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ******/}
                    <div>
                        <label className="label_for_input">ID Proof</label>
                        <div className="radio_button_container">
                            <InputRadio
                                register={register}
                                label="Aadhar Card"
                                id="coachAadharCard"
                                registerWith="coachIdProof.idProofName"
                                errorMsg="* Please select your ID"
                            />
                            <InputRadio
                                register={register}
                                label="Pan Card"
                                id="coachPanCard"
                                registerWith="coachIdProof.idProofName"
                                errorMsg="* Please select your ID"
                            />
                            <InputRadio
                                register={register}
                                label="DL"
                                id="coachDL"
                                registerWith="coachIdProof.idProofName"
                                errorMsg="* Please select your ID"
                            />
                        </div>
                        <InputWithTypeFile
                            id="idProof"
                            errors={
                                errors.coachIdProof?.idProofName?.message || ""
                            }
                            errorMsg="* ID proof is required"
                            register={register}
                            registerWith="coachIdProof.idProofFile"
                        />
                        {errors.coachIdProof && (
                            <p className="invalid_form_error">
                                {errors.coachIdProof?.idProofName
                                    ? errors.coachIdProof?.idProofName?.message
                                    : errors.coachIdProof?.idProofFile?.message}
                            </p>
                        )}
                    </div>
                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ENDS ******/}

                    {/****** VACCINATION CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="coachVaccinationCertificate"
                        label="Vaccination Certificate"
                        errors={
                            errors.coachVaccinationCertificate?.message || ""
                        }
                        errorMsg="* Vaccination Certificate is required"
                        register={register}
                        registerWith="coachVaccinationCertificate"
                    />
                    {/****** VACCINATION CERTIFICATE ENDS******/}

                    {/****** PAN CARD ******/}
                    <InputWithTypeFile
                        id="coachPanCard"
                        label="Pan Card"
                        errors={errors.coachPanCard?.message || ""}
                        errorMsg="* Pan Card is required"
                        register={register}
                        registerWith="coachPanCard"
                    />
                    {/****** PAN CARD ENDS ******/}

                    {/****** BANK NAME ******/}
                    <InputSelectOption
                        label="Bank Name"
                        register={register}
                        registerWith="coachBankName"
                        errorMsg="* Please select your Bank"
                        array={sportsArray}
                        errors={errors.coachBankName?.message || ""}
                    />
                    {/****** BANK NAME ENDS ******/}

                    {/****** ACCOUNT NUMBER ENDS ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.coachAccountNumber?.message || ""}
                        label="Account Number"
                        id="coachAccountNumber"
                        errorMsg="* Please enter your Account Number"
                        type="number"
                    />
                    {/****** ACCOUNT NUMBER ENDS ******/}

                    {/****** IFSC CODE ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.coachIfscCode?.message || ""}
                        label="IFSC Code"
                        id="coachIfscCode"
                        errorMsg="* Please enter your IFSC Code"
                        type="text"
                    />
                    {/****** IFSC CODE ENDS ******/}

                    {/****** UPI ID ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.coachUpiId?.message || ""}
                        label="UPI ID"
                        id="coachUpiId"
                        errorMsg="* Please enter your UPI ID"
                        type="text"
                    />
                    {/****** UPI ID ENDS ******/}

                    <ButtonCustom
                        type="submit"
                        name="save"
                        padding="0.5rem 3rem"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                    />
                </form>
            </div>
        </KycDetailsSection>
    );
}

export default KycDetailsCoach;
