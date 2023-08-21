import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Container } from "@mui/material";

import { KycDetailsSection } from "./style";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";
import { KycCoachInterface } from "./KycDetailsCoach";
import { bankNames } from "../../../../../utils/BankNames";
import { useUpdateCoachKycMutation } from "../../../../../Redux/Api/api";

import {
    checkObjectLength,
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../../global";
import InputRadio from "../../../../../Components/InputRadio";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputWithTypeFile from "../../../../../Components/InputWithTypeFile";
import InputSelectOption from "../../../../../Components/InputSelectOption";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";

function KycDetailsCoach() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [loading, setLoading] = useState<boolean>(false);

    const getIdProofType = (type: string) => {
        if (type === "aadhaar") {
            return "Aadhaar Card";
        } else if (type === "pan") {
            return "Pan Card";
        } else if (type === "dl") {
            return "DL";
        } else {
            return "";
        }
    };

    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const idProofType = getIdProofType(userData.idProofType);

    const defaultValues: KycCoachInterface = {
        accountNumber: userData.accountNumber,
        bankName: userData.bankName,
        ifscCode: userData.ifscCode,
        upiId: userData.upiId,
        idProofType: idProofType,
        idProofs: "",
        panCard: "",
    };

    const {
        watch,
        trigger,
        register,
        clearErrors,
        handleSubmit,
        formState: { errors },
    } = useForm<KycCoachInterface>({ defaultValues, mode: "onChange" });

    const [updateCoachKyc] = useUpdateCoachKycMutation();
    const isErrorExist = checkObjectLength(errors);

    const upiId = watch("upiId");
    const bankName = watch("bankName");
    const ifscCode = watch("ifscCode");
    const accountNumber = watch("accountNumber");

    useEffect(() => {
        if (userAccessToken) trigger();
    }, []);

    useEffect(() => {
        if (upiId) clearErrors(["bankName", "ifscCode", "accountNumber"]);
        else trigger(["bankName", "ifscCode", "accountNumber"]);

        if (bankName || ifscCode || accountNumber) clearErrors("upiId");
        else trigger("upiId");
    }, [upiId, bankName, ifscCode, accountNumber]);

    const onSubmit = async (data: KycCoachInterface) => {
        setLoading(true);
        const idProofType = data.idProofType?.split(" ")[0].toLowerCase();
        const rawData = {
            ...data,
            idProofType,
        };
        if (userData?.idProofUrls?.length && !data.idProofs?.length) {
            delete rawData["idProofType"];
            delete rawData["idProofs"];
        }
        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: Urls.UPDATE_COACH_PROFILE,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalFormData,
        };

        try {
            const response: any = await updateCoachKyc(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "KYC details updated",
                    "success"
                );
                navigate(`${Paths.PROFILE}/${Paths.BATCHES}`);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.message || error?.data?.message),
                "error"
            );
            setLoading(false);
        }
    };

    return (
        <Container style={{ padding: 0 }}>
            <KycDetailsSection>
                <form
                    onSubmit={handleSubmit((data: KycCoachInterface) =>
                        onSubmit(data)
                    )}
                >
                    {/****** ID PROOF: AADHAAR, PAN, DRIVING LICENSE ******/}
                    <div>
                        <div className="label_bolder">
                            <p>ID Proof</p>
                            <span className="straight_line more_width"></span>
                        </div>
                        <div className="radio_button_container">
                            <InputRadio
                                register={register}
                                label="Aadhaar Card"
                                id="coachAadharCard"
                                registerWith="idProofType"
                                errorMsg="* Please select your ID type"
                            />
                            <InputRadio
                                register={register}
                                label="Pan Card"
                                id="coachPanCard"
                                registerWith="idProofType"
                                errorMsg="* Please select your ID type"
                            />
                            <InputRadio
                                register={register}
                                label="DL"
                                id="coachDL"
                                registerWith="idProofType"
                                errorMsg="* Please select your ID type"
                            />
                        </div>
                        <InputWithTypeFile
                            id="idProof"
                            trigger={trigger}
                            clearErrors={clearErrors}
                            errors={
                                errors.idProofType?.message ||
                                errors.idProofs?.message ||
                                ""
                            }
                            errorMsg="* ID proof docs. is required"
                            register={register}
                            registerWith="idProofs"
                            urls={userData.idProofUrls}
                        />
                        {(errors.idProofType || errors.idProofs) && (
                            <p className="invalid_form_error">
                                {errors.idProofType?.message ||
                                    errors.idProofs?.message}
                            </p>
                        )}
                        {/* {errors.idProofType ? (
                        <p className="invalid_form_error">
                            {errors.idProofType?.message}
                           
                        </p>
                    ) : errors.idProofs ? (
                        <p className="invalid_form_error">
                            {errors.idProofs?.message}
                            
                        </p>
                    ) : null} */}
                    </div>
                    {/****** ID PROOF: AADHAAR, PAN, DRIVING LICENSE ENDS ******/}

                    {/****** PAN CARD ******/}
                    <InputWithTypeFile
                        id="panCard"
                        trigger={trigger}
                        clearErrors={clearErrors}
                        label="Pan Card"
                        errors={errors.panCard?.message || ""}
                        errorMsg="* Pan Card is required"
                        register={register}
                        registerWith="panCard"
                        urls={userData.panCardUrls}
                    />
                    {/****** PAN CARD ENDS ******/}

                    <div className="label_bolder bank_details_br">
                        <p>Bank Details</p>{" "}
                        <span className="straight_line"></span>
                    </div>

                    {/****** BANK NAME ******/}
                    <InputSelectOption
                        label="Bank Name"
                        register={register}
                        isRequired={!upiId}
                        registerWith="bankName"
                        errorMsg="* Please select your Bank"
                        array={bankNames}
                        errors={errors.bankName?.message || ""}
                    />
                    {/****** BANK NAME ENDS ******/}

                    {/****** ACCOUNT NUMBER ENDS ******/}
                    <InputTextAndEmail
                        register={register}
                        isRequired={!upiId}
                        errors={errors.accountNumber?.message || ""}
                        label="Account Number"
                        id="accountNumber"
                        errorMsg="* Please enter your Account Number"
                        type="number"
                    />
                    {/****** ACCOUNT NUMBER ENDS ******/}

                    {/****** IFSC CODE ******/}
                    <InputTextAndEmail
                        register={register}
                        isRequired={!upiId}
                        errors={errors.ifscCode?.message || ""}
                        label="IFSC Code"
                        id="ifscCode"
                        errorMsg="* Please enter your IFSC Code"
                        type="text"
                    />
                    {/****** IFSC CODE ENDS ******/}

                    <div className="or_br">OR</div>

                    {/****** UPI ID ******/}
                    <InputTextAndEmail
                        register={register}
                        isRequired={!bankName || !ifscCode || !accountNumber}
                        errors={errors.upiId?.message || ""}
                        label="UPI ID"
                        id="upiId"
                        errorMsg="* Please enter your UPI ID"
                        type="text"
                    />
                    {/****** UPI ID ENDS ******/}

                    <ButtonCustom
                        type="submit"
                        name="save"
                        padding="8px"
                        disabled={isErrorExist || loading}
                        applyWidth={false}
                        isLoading={loading}
                        fontSize="14px"
                    />
                </form>
            </KycDetailsSection>
        </Container>
    );
}

export default KycDetailsCoach;
