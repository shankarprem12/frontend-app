import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { differenceInDays } from "date-fns";

import Urls from "../../../utils/Urls";
import Paths from "../../../utils/Paths";
import { SelectorInterface } from "../../..";
import {
    MY_SESSION,
    scrollToTop,
    RAZORPAY_KEY,
    BATCH_ENROL_MESSAGE,
    openSnackbarFunction,
} from "../../../global";
import { BatchDetailsDiv, BatchProgressContainerSpan } from "./style";
import { setShowCongratulations } from "../../../Redux/Slices/ModalSlice";
import { api, useCreateOrderForRazorpayMutation } from "../../../Redux/Api/api";

import ButtonCustom from "../../../Components/ButtonCustom";
import { setUserTabination } from "../../../Redux/Slices/GetUserDetails";
import BatchDetailsComponent from "../../../Components/BatchDetailsComponent";

const razorpayCheckoutUrl = "https://checkout.razorpay.com/v1/checkout.js";

function BatchDetails({ batchObject }: any) {
    useEffect(() => {
        scrollToTop();
    }, []);

    const monthlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "monthly",
        subTotal: batchObject?.monthlyFee,
        taxes: 0.18 * (batchObject?.monthlyFee || 0),
    };
    const quarterlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "quaterly",
        subTotal: batchObject?.quaterlyFee,
        taxes: 0.18 * (batchObject?.quaterlyFee || 0),
    };
    const halfYearlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "halfYearly",
        subTotal: batchObject?.halfYearlyFee,
        taxes: 0.18 * (batchObject?.halfYearlyFee || 0),
    };

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const startDate = new Date(batchObject?.updatedAt);
    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;

    const [feesPlan, setFeesPlan] = useState(monthlyFeesPlan);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [daysDifference, setDaysDifference] = useState<number>(0);

    // const [sendOrderResponse] = useSendOrderResponseMutation();
    const [createOrderForRazorpay] = useCreateOrderForRazorpayMutation();

    useEffect(() => {
        calculateDaysDifference();
    }, []);

    const calculateDaysDifference = () => {
        const today = new Date();
        const difference = differenceInDays(today, startDate);
        setDaysDifference(difference);
    };

    // const returnRequestObject = (orderId: string, status: string) => {
    //     const reqObj = {
    //         url: Urls.PAYMENT_ORDERS_COMPLETE,
    //         headers: {
    //             Authorization: `Bearer ${userAccessToken}`,
    //         },
    //         body: {
    //             orderId: orderId,
    //             status: status,
    //         },
    //     };
    //     return reqObj;
    // };

    const handlePlanChange = (plan: string) => {
        if (plan === "quarterly") {
            setFeesPlan(quarterlyFeesPlan);
        } else if (plan === "halfYearly") {
            setFeesPlan(halfYearlyFeesPlan);
        } else {
            setFeesPlan(monthlyFeesPlan);
        }
    };

    const loadScript = (src: string) => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    const displayRazorpay = async (orderId: string) => {
        const res = await loadScript(razorpayCheckoutUrl);

        if (!res) {
            alert("Razorpay SDK failed to load. Are you online?");
            return;
        }

        const options = {
            key: RAZORPAY_KEY,
            currency: "INR",
            order_id: String(orderId),
            config: {
                display: {
                    hide: [{ method: "paylater" }],
                },
            },
            handler: async (response: any) => {
                if (response.razorpay_payment_id) {
                    // const obj = returnRequestObject(String(orderId), "paid");
                    // await sendOrderResponse(obj);
                    dispatch(
                        setShowCongratulations({
                            show: true,
                            content: BATCH_ENROL_MESSAGE,
                        })
                    );
                    api.endpoints.getPlayerSessions;
                    dispatch(setUserTabination(MY_SESSION));
                    navigate(Paths.PROFILE);
                } else {
                    console.log("payment not done !!!");
                }
            },
            prefill: {
                name: userData?.fullName,
                email: userData?.email,
                phone_number: selector.authSlice.userMobileNo,
            },
        };
        // @ts-ignore
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
        paymentObject.on("payment.failed", async (res: any) => {
            console.log("res", res);
            // const obj = returnRequestObject(String(orderId), "failed");
            // const request = await sendOrderResponse(obj);
            // console.log("backend failure request", request);
        });
    };

    const handlePayment = async () => {
        const reqObject = {
            url: Urls.CREATE_ORDER_FOR_RAZORPAY,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: {
                orderType: "joinBatch",
                batchId: String(batchObject._id),
                planType: String(feesPlan.plan),
                playerId: String(userData._id),
            },
        };
        try {
            setIsLoading(true);
            const response: any = await createOrderForRazorpay(
                reqObject
            ).unwrap();

            if (response?.success) {
                await displayRazorpay(response?.data?.razorpayOrderId);
                setIsLoading(false);
            }
        } catch (error: any) {
            console.log(error);
            if (error?.data?.status === 401) {
                openSnackbarFunction(
                    dispatch,
                    "Please login or sign-up in order to continue",
                    "info"
                );
            } else {
                openSnackbarFunction(dispatch, error?.data?.message, "error");
            }
            setIsLoading(false);
        }
    };

    return (
        <BatchDetailsDiv>
            <BatchDetailsComponent batch={batchObject}>
                <BatchProgressContainerSpan>
                    <progress
                        id="file"
                        value={batchObject?.currentStrength}
                        max={batchObject?.batchStrength}
                    />
                    <span>
                        {batchObject?.currentStrength} of{" "}
                        {batchObject?.batchStrength} filled
                    </span>
                    <span style={{ float: "right" }}>
                        Updated {daysDifference} day ago
                    </span>
                </BatchProgressContainerSpan>

                <footer>
                    <h5>Choose Your Plan</h5>
                    <div>
                        <article
                            id="monthly"
                            onClick={() => handlePlanChange("monthly")}
                            className={
                                feesPlan.plan === "monthly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Monthly</h6>
                            <div>
                                <p>₹ {batchObject?.monthlyFee} /</p>
                                <p>month + Taxes</p>
                            </div>
                        </article>
                        <article
                            id="quaterly"
                            onClick={() => handlePlanChange("quarterly")}
                            className={
                                feesPlan.plan === "quaterly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Quarterly</h6>
                            <div>
                                <p>₹ {batchObject?.quaterlyFee} /</p>
                                <p>3 months + Taxes</p>
                            </div>
                        </article>
                        <article
                            id="halfYearly"
                            onClick={() => handlePlanChange("halfYearly")}
                            className={
                                feesPlan.plan === "halfYearly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Half-Yearly</h6>
                            <div>
                                <p>₹ {batchObject?.halfYearlyFee} /</p>
                                <p>6 months + Taxes</p>
                            </div>
                        </article>
                    </div>
                </footer>
            </BatchDetailsComponent>

            <article>
                <div>
                    <header>
                        <h3>Plan Summary</h3>
                    </header>

                    <div>
                        <div>
                            <p>Plan</p>
                            <p>
                                {feesPlan.plan === "halfYearly"
                                    ? "Half Yearly"
                                    : feesPlan.plan === "quaterly"
                                    ? "Quarterly"
                                    : feesPlan.plan}
                            </p>
                        </div>
                        <div>
                            <p>Fees</p>
                            <p>₹ {feesPlan.subTotal}</p>
                        </div>
                        <div>
                            <p>Taxes</p>
                            <p>₹ {feesPlan.taxes.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <footer>
                    <div className="total-payment">
                        <p>Total</p>
                        <p>₹ {feesPlan.subTotal + feesPlan.taxes}</p>
                    </div>

                    <ButtonCustom
                        type="button"
                        name="pay now"
                        padding="4px 20px"
                        disabled={isLoading}
                        isLoading={isLoading}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={handlePayment}
                    />
                </footer>
            </article>
        </BatchDetailsDiv>
    );
}

export default BatchDetails;
