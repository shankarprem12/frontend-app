import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import { SelectorInterface } from "../../../../..";
import { RadioButtonDiv, PersonalDetailSection } from "./style";
import useDateValidate from "../../../../../Hooks/useDateValidate";
import { PlayerPersonalDetailsInterface } from "./PersonalDetailsPlayer";

import InputRadio from "../../../../../Components/InputRadio";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputWithTypeFile from "../../../../../Components/InputWithTypeFile";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";

function PersonalDetailsPlayer() {
    const selector = useSelector((store: SelectorInterface) => store);
    const data = selector.getUserDetailsSlice.userData;
    const a = data.dob.substring(0, 10).split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;

    const defaultValues: PlayerPersonalDetailsInterface = {
        fullName: data.fullName,
        dob: newDate,
        gender: data.gender,
        email: data.email,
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
            file: "",
        },
    };

    const {
        watch,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PlayerPersonalDetailsInterface>({ defaultValues });

    const onSubmit = (data: PlayerPersonalDetailsInterface) => {
        if (customFieldError) return;
        console.log("data", data);
    };

    const [customFieldError] = useDateValidate(watch("dob"));
    const vaccination = watch("vaccination");
    const pastInjuries = watch("pastInjuries");
    const pastHealthIssues = watch("pastHealthIssues");
    const pastInjuriesDescription = watch("pastInjuries.description");
    const pastHealthIssuesDescription = watch("pastHealthIssues.description");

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
                        errors={
                            customFieldError
                                ? customFieldError
                                : errors.dob?.message || ""
                        }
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
                            registerWith="idProof.file"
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
                        type="text"
                    />
                    {/****** GOALS ENDS ******/}

                    {/****** PAST INJURIES ******/}
                    <label className="label_for_input">
                        Past Injury / Injuries
                    </label>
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
                                {...register("pastInjuries.answer", {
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
                                {...register("pastInjuries.answer", {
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
                                value="Don't want to disclose"
                                {...register("pastInjuries.answer", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.pastInjuries?.answer?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.pastInjuries?.answer?.message}
                        </p>
                    ) : null}

                    {pastInjuries.answer === "yes" ? (
                        <InputTextAndEmail
                            register={register}
                            errors={
                                errors.pastInjuries?.description?.message || ""
                            }
                            label="What are your Past Injury / Injuries?"
                            id="pastInjuries.description"
                            errorMsg="* Please enter description"
                            type="text"
                            placeholder="Write in detail about your past injury"
                            className="injury-health-container"
                            textLength={pastInjuriesDescription.length}
                        />
                    ) : null}
                    {/****** PAST INJURIES ENDS ******/}

                    {/****** PAST HEALTH ISSUES ******/}
                    <label className="label_for_input">
                        Past Health issues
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
                                value="yes"
                                {...register("pastHealthIssues.answer", {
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
                                {...register("pastHealthIssues.answer", {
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
                                value="Don't want to disclose"
                                {...register("pastHealthIssues.answer", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.pastHealthIssues?.answer?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.pastHealthIssues?.answer?.message}
                        </p>
                    ) : null}

                    {pastHealthIssues.answer === "yes" ? (
                        <InputTextAndEmail
                            register={register}
                            errors={
                                errors.pastHealthIssues?.description?.message ||
                                ""
                            }
                            label="Briefly describe your health issues"
                            id="pastHealthIssues.description"
                            errorMsg="* Please enter description"
                            type="textarea"
                            placeholder="Descirbe your health issues"
                            className="injury-health-container"
                            textLength={pastHealthIssuesDescription.length}
                        />
                    ) : null}
                    {/****** PAST HEALTH ISSUES ENDS ******/}

                    {/****** VACCINATION CERTIFICATE ******/}
                    <label className="label_for_input">
                        Have you been vaccinated?
                    </label>
                    <div className="id_proof_radio radio_toggle">
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationYes"
                            >
                                yes
                            </label>
                            <input
                                type="radio"
                                id="vaccinationYes"
                                value="yes"
                                {...register("vaccination.answer", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationNo"
                            >
                                no
                            </label>
                            <input
                                type="radio"
                                id="vaccinationNo"
                                value="no"
                                {...register("vaccination.answer", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                        <RadioButtonDiv>
                            <label
                                className="label_for_radio"
                                htmlFor="vaccinationDon_t"
                            >
                                Don't want to disclose
                            </label>
                            <input
                                type="radio"
                                id="vaccinationDon_t"
                                value="Don't want to disclose"
                                {...register("vaccination.answer", {
                                    required: "* This field is required",
                                })}
                            />
                        </RadioButtonDiv>
                    </div>
                    {errors.vaccination?.answer?.message ? (
                        <p className="invalid_form_error _error">
                            {errors.vaccination?.answer?.message}
                        </p>
                    ) : null}

                    {vaccination.answer === "yes" ? (
                        <InputWithTypeFile
                            id="vaccination.file"
                            label=""
                            // @ts-ignore
                            errors={errors.vaccination?.file?.message || ""}
                            errorMsg="* Vaccination Certificate is required"
                            register={register}
                            registerWith="vaccination.file"
                        />
                    ) : null}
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
