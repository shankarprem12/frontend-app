import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import { KycDetailsSection } from "./style";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";
import { KycCoachInterface } from "./KycDetailsCoach";
import { useUpdateCoachKycMutation } from "../../../../../Redux/Api/api";

import {
    convertObjectToFormData,
    openSnackbarFunction,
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

    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const idProofType =
        userData.idProofType === "aadhaar"
            ? "Aadhaar Card"
            : userData.idProofType === "pan"
            ? "Pan Card"
            : userData.idProofType === "dl"
            ? "DL"
            : "";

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
    const isErrorExist = Object.keys(errors).length >= 1;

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
        if (!bankName && !ifscCode && !accountNumber) {
            delete rawData["bankName"];
            delete rawData["ifscCode"];
            delete rawData["accountNumber"];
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
            const response: any = await updateCoachKyc(reqObject);
            if (response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    "KYC details updated",
                    "success"
                );
                navigate(`${Paths.PROFILE}/${Paths.BATCHES}`);
            } else if (!response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    response?.error?.data.message,
                    "error"
                );
            }
            setLoading(false);
        } catch (error: any) {
            setLoading(false);
            console.log(error);
            openSnackbarFunction(dispatch, String(error), "error");
        }
    };

    return (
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
                    {errors.idProofType ? (
                        <p className="invalid_form_error">
                            {errors.idProofType?.message}
                        </p>
                    ) : errors.idProofs ? (
                        <p className="invalid_form_error">
                            {errors.idProofs?.message}
                        </p>
                    ) : null}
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
                    <p>Bank Details</p> <span className="straight_line"></span>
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
    );
}

export default KycDetailsCoach;

const bankNames = [
    "HDFC Bank Ltd",
    "ICICI Bank Ltd.",
    "State Bank of India",
    "Kotak Mahindra Bank Ltd",
    "Axis Bank Ltd.",
    "Punjab National Bank",
    "Bank of Baroda",
    "Bank of India",
    "Bank of Maharashtra",
    "Canara Bank",
    "Central Bank of India",
    "Indian Bank",
    "Indian Overseas Bank",
    "Punjab & Sind Bank",
    "UCO Bank",
    "Union Bank of India",
    "Bandhan Bank Ltd.",
    "CSB Bank Ltd.",
    "City Union Bank Ltd.",
    "DCB Bank Ltd.",
    "Dhanlaxmi Bank Ltd.",
    "Federal Bank Ltd.",
    "Induslnd Bank Ltd",
    "IDFC First Bank Ltd.",
    "Jammu & Kashmir Bank Ltd.",
    "Karnataka Bank Ltd.",
    "Karur Vysya Bank Ltd.",
    "Lakshmi Vilas Bank Ltd.",
    "Nainital Bank Ltd.",
    "RBL Bank Ltd.",
    "South Indian Bank Ltd.",
    "Tamilnad Mercantile Bank Ltd.",
    "YES Bank Ltd.",
    "IDBI Bank Ltd.",
    "Au Small Finance Bank Limited",
    "Capital Small Finance Bank Limited",
    "Equitas Small Finance Bank Limited",
    "Suryoday Small Finance Bank Limited",
    "Ujjivan Small Finance Bank Limited",
    "Utkarsh Small Finance Bank Limited",
    "ESAF Small Finance Bank Limited",
    "Fincare Small Finance Bank Limited",
    "Jana Small Finance Bank Limited",
    "North East Small Finance Bank Limited",
    "Shivalik Small Finance Bank Limited",
    "Unity Small Finance Bank Limited",
    "India Post Payments Bank Limited",
    "Fino Payments Bank Limited",
    "Paytm Payments Bank Limited",
    "Airtel Payments Bank Limited",
    "Andhra Pragathi Grameena Bank",
    "Andhra Pradesh Grameena Vikas Bank",
    "Arunachal Pradesh Rural Bank",
    "Aryavart Bank",
    "Assam Gramin Vikash Bank",
    "Bangiya Gramin Vikas Bank",
    "Baroda Gujarat Gramin Bank",
    "Baroda Rajasthan Kshetriya Gramin Bank",
    "Baroda UP Bank",
    "Chaitanya Godavari Grameena Bank",
    "Chhattisgarh Rajya Gramin Bank",
    "Dakshin Bihar Gramin Bank",
    "Ellaquai Dehati Bank",
    "Himachal Pradesh Gramin Bank",
    "J&K Grameen Bank",
    "Jharkhand Rajya Gramin Bank",
    "Karnataka Gramin Bank",
    "Karnataka Vikas Grameena Bank",
    "Kerala Gramin Bank",
    "Madhya Pradesh Gramin Bank",
    "Madhyanchal Gramin Bank",
    "Maharashtra Gramin Bank",
    "Manipur Rural Bank",
    "Meghalaya Rural Bank",
    "Mizoram Rural Bank",
    "Nagaland Rural Bank",
    "Odisha Gramya Bank",
    "Paschim Banga Gramin Bank",
    "Prathama UP Gramin Bank",
    "Puduvai Bharathiar Grama Bank",
    "Punjab Gramin Bank",
    "Rajasthan Marudhara Gramin Bank",
    "Saptagiri Grameena Bank",
    "Sarva Haryana Gramin Bank",
    "Saurashtra Gramin Bank",
    "Tamil Nadu Grama Bank",
    "Telangana Grameena Bank",
    "Tripura Gramin Bank",
    "Utkal Grameen bank",
    "Uttar Bihar Gramin Bank",
    "Uttarakhand Gramin Bank",
    "Uttarbanga Kshetriya Gramin Bank",
    "Vidharbha Konkan Gramin Bank",
    "AB Bank Ltd.",
    "Abu Dhabi Commercial Bank Ltd.",
    "American Express Banking Corporation",
    "Australia and New Zealand Banking Group Ltd.",
    "Barclays Bank Plc.",
    "Bank of America",
    "Bank of Bahrain & Kuwait BSC",
    "Bank of Ceylon",
    "Bank of China",
    "Bank of Nova Scotia",
    "BNP Paribas",
    "Citibank N.A.",
    "Cooperatieve Rabobank U.A.",
    "Credit Agricole Corporate & Investment Bank",
    "Credit Suisse A.G",
    "CTBC Bank Co., Ltd.",
    "DBS Bank India Limited*",
    "Deutsche Bank",
    "Doha Bank Q.P.S.C",
    "Emirates Bank NBD",
    "First Abu Dhabi Bank PJSC",
    "FirstRand Bank Ltd",
    "HSBC Ltd",
    "Industrial & Commercial Bank of China Ltd.",
    "Industrial Bank of Korea",
    "J.P. Morgan Chase Bank N.A.",
    "JSC VTB Bank",
    "KEB Hana Bank",
    "Kookmin Bank",
    "Krung Thai Bank Public Co. Ltd.",
    "Mashreq Bank PSC",
    "Mizuho Bank Ltd.",
    "MUFG Bank, Ltd.",
    "NatWest Markets Plc",
    "PT Bank Maybank Indonesia TBK",
    "Qatar National Bank (Q.P.S.C.)",
    "Sberbank",
    "SBM Bank (India) Limited*",
    "Shinhan Bank",
    "Societe Generale",
    "Sonali Bank Ltd.",
    "Standard Chartered Bank",
    "Sumitomo Mitsui Banking Corporation",
    "United Overseas Bank Ltd",
    "Woori Bank",
];
