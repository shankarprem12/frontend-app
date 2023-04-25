import { useForm } from "react-hook-form";

import { RadioButtonDiv, PersonalDetailSection } from "./style";
import { PlayerPersonalDetailsInterface } from "./PersonalDetailsPlayer";

import InputRadio from "../../../../../Components/InputRadio";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputWithTypeFile from "../../../../../Components/InputWithTypeFile";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";

const defaultValues: PlayerPersonalDetailsInterface = {
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    idProof: {
        name: "",
        file: "",
    },
    goals: "",
    pastInjuries: {
        answer: "",
        description: "",
    },
    pastHealthIssues: {
        answer: "",
        description: "",
    },
    vaccination: {
        answer: "",
        file: null,
    },
};

function PersonalDetailsPlayer() {
    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PlayerPersonalDetailsInterface>({ defaultValues });

    const onSubmit = (data: PlayerPersonalDetailsInterface) => {
        console.log("data", data);
    };

    return (
        <PersonalDetailSection>
            <div>
                <form
                    onSubmit={handleSubmit(
                        (data: PlayerPersonalDetailsInterface) => onSubmit(data)
                    )}
                >
                    {/****** FULL NAME ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.fullName?.message || ""}
                        label="Full Name"
                        id="fullName"
                        errorMsg="* Please enter your Full Name"
                        type="text"
                    />
                    {/****** FULL NAME ENDS ******/}

                    {/****** DOB ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.dob?.message || ""}
                        label="DOB"
                        id="dob"
                        errorMsg="* Please enter your DOB"
                        type="text"
                    />
                    {/****** DOB ENDS ******/}

                    {/****** GENDER ******/}
                    <label className="label_for_input" htmlFor="idProof">
                        Gender
                    </label>
                    <div className="id_proof_radio">
                        <InputRadio
                            register={register}
                            label="male"
                            id="playerMale"
                            registerWith="gender"
                            errorMsg="* Please select your gender"
                        />
                        <InputRadio
                            register={register}
                            label="female"
                            id="playerFemale"
                            registerWith="gender"
                            errorMsg="* Please select your gender"
                        />
                    </div>
                    {errors.gender?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.gender?.message}
                        </p>
                    ) : null}
                    {/****** GENDER ENDS ******/}

                    {/****** EMAIL ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.email?.message || ""}
                        label="Email"
                        id="email"
                        errorMsg="* Please enter your Email"
                        type="email"
                    />
                    {/****** EMAIL ENDS ******/}

                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ******/}
                    <div>
                        <label className="label_for_input">ID Proof</label>
                        <div className="radio_button_container">
                            <InputRadio
                                register={register}
                                label="Aadhar Card"
                                id="playerAadharCard"
                                registerWith="idProof.name"
                                errorMsg="* Please select your ID"
                            />
                            <InputRadio
                                register={register}
                                label="Pan Card"
                                id="playerPanCard"
                                registerWith="idProof.name"
                                errorMsg="* Please select your ID"
                            />
                            <InputRadio
                                register={register}
                                label="DL"
                                id="playerDL"
                                registerWith="idProof.name"
                                errorMsg="* Please select your ID"
                            />
                        </div>
                        <InputWithTypeFile
                            id="idProof"
                            errors={errors.idProof?.name?.message || ""}
                            errorMsg="* ID proof is required"
                            register={register}
                            registerWith="idProof.idProofFile"
                        />
                        {errors.idProof && (
                            <p className="invalid_form_error">
                                {errors.idProof?.name
                                    ? errors.idProof?.name?.message
                                    : errors.idProof?.file?.message}
                            </p>
                        )}
                    </div>
                    {/****** ID PROOF: AADHAR, PAN, DRIVING LICENSE ENDS ******/}

                    {/****** GOALS ******/}
                    <InputTextAndEmail
                        register={register}
                        errors={errors.goals?.message || ""}
                        label="GOALS"
                        id="goals"
                        errorMsg="* Please enter your goals"
                        type="number"
                    />
                    {/****** GOALS ENDS ******/}

                    {/****** PAST INJURIES ******/}
                    <label className="label_for_input">PAST INJURIES</label>
                    <div className="id_proof_radio radio_toggle">
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesYes"
                                value="yes"
                                {...register("pastInjuries", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesNo"
                                value="no"
                                {...register("pastInjuries", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastInjuriesDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="pastInjuriesDon_t"
                                value="no"
                                {...register("pastInjuries", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.pastInjuries?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.pastInjuries?.message}
                        </p>
                    ) : null}
                    {/****** PAST INJURIES ENDS ******/}

                    {/****** PAST HEALTH ISSUES ******/}
                    <label className="label_for_input">
                        PAST HEALTH ISSUES
                    </label>
                    <div className="id_proof_radio radio_toggle">
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesYes"
                                value="no"
                                {...register("pastHealthIssues", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesNo"
                                value="no"
                                {...register("pastHealthIssues", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="pastHealthIssuesDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="pastHealthIssuesDon_t"
                                value="no"
                                {...register("pastHealthIssues", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.pastHealthIssues?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.pastHealthIssues?.message}
                        </p>
                    ) : null}
                    {/****** PAST HEALTH ISSUES ENDS ******/}

                    {/****** VACCINATION CERTIFICATE ******/}
                    <InputWithTypeFile
                        id="vaccination"
                        label="Vaccination Certificate"
                        errors={errors.vaccination?.message || ""}
                        errorMsg="* Vaccination Certificate is required"
                        register={register}
                        registerWith="vaccination"
                    />
                    {/****** VACCINATION CERTIFICATE ENDS******/}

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
        </PersonalDetailSection>
    );
}

export default PersonalDetailsPlayer;
