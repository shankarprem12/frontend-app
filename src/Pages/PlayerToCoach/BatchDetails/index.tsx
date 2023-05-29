import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Urls from "../../../utils/Urls";
import { BatchDetailsDiv } from "./style";
import { SelectorInterface } from "../../..";
import {
    BATCH_ENROL_MESSAGE,
    RAZORPAY_KEY,
    openSnackbarFunction,
    scrollToTop,
} from "../../../global";
import { setShowCongratulations } from "../../../Redux/Slices/ModalSlice";
import { useCreateOrderForRazorpayMutation } from "../../../Redux/Api/api";

import sportLogo from "../../../Assets/sportLogo.svg";
import ButtonCustom from "../../../Components/ButtonCustom";
import Paths from "../../../utils/Paths";
import { setUserTabination } from "../../../Redux/Slices/GetUserDetails";
import { MY_SESSION } from "../../../global";

function BatchDetails({ batchObject }: any) {
    useEffect(() => {
        scrollToTop();
    }, []);

    const monthlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "monthly",
        subTotal: batchObject?.monthlyFee,
        platformFees: 400,
        taxes: 200,
    };
    const quarterlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "quaterly",
        subTotal: batchObject?.quaterlyFee,
        platformFees: 600,
        taxes: 350,
    };
    const halfYearlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "halfYearly",
        subTotal: batchObject?.halfYearlyFee,
        platformFees: 800,
        taxes: 500,
    };

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const userData = selector.getUserDetailsSlice.userData;

    const [feesPlan, setFeesPlan] = useState(monthlyFeesPlan);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [createOrderForRazorpay] = useCreateOrderForRazorpayMutation();

    const handlePlanChange = (plan: string) => {
        plan === "quaterly"
            ? setFeesPlan(quarterlyFeesPlan)
            : plan === "halfYearly"
            ? setFeesPlan(halfYearlyFeesPlan)
            : plan === "monthly"
            ? setFeesPlan(monthlyFeesPlan)
            : null;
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
        const res = await loadScript(
            "https://checkout.razorpay.com/v1/checkout.js"
        );

        if (!res) {
            alert("Razorpay SDK failed to load. Are you online?");
            return;
        }

        const options = {
            key: RAZORPAY_KEY,
            currency: "INR",
            order_id: String(orderId),
            handler: (response: any) => {
                if (response.razorpay_payment_id) {
                    dispatch(
                        setShowCongratulations({
                            show: true,
                            content: BATCH_ENROL_MESSAGE,
                        })
                    );
                    dispatch(setUserTabination(MY_SESSION));
                    navigate(Paths.PROFILE);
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
            const response: any = await createOrderForRazorpay(reqObject);

            if (response?.data?.success) {
                await displayRazorpay(response.data.data.razorpayOrderId);
                setIsLoading(false);
            } else if (!response?.data?.success) {
                if ([400, 403].includes(response?.error.status)) {
                    openSnackbarFunction(
                        dispatch,
                        response?.error?.data.message,
                        "info"
                    );
                } else if ([401].includes(response?.error.status)) {
                    openSnackbarFunction(
                        dispatch,
                        "Please login to continue",
                        "info"
                    );
                } else {
                    openSnackbarFunction(
                        dispatch,
                        response?.error?.data.message,
                        "error"
                    );
                }
                setIsLoading(false);
            }
        } catch (error: any) {
            console.log(error);
            setIsLoading(false);
            openSnackbarFunction(dispatch, error?.message, "error");
        }
    };

    return (
        <BatchDetailsDiv>
            <article>
                <header>
                    <img src={sportLogo} alt="sport-logo" />
                    <div>
                        <h3>{batchObject?.batchName}</h3>
                        <h4>{batchObject?.sport.name}</h4>
                    </div>
                </header>

                <div>
                    <div>
                        <p>Gender</p>
                        <p>{batchObject?.gender}</p>
                    </div>
                    <div>
                        <p>Age Group</p>
                        <p>{`${batchObject?.minAge}-${batchObject?.maxAge}`}</p>
                    </div>
                    <div>
                        <p>Time Slot</p>
                        <p>Morning 07:00 AM - 08:00 AM</p>
                    </div>
                    <div>
                        <p>Venue</p>
                        <p>{batchObject?.venue.title}</p>
                    </div>
                    <div>
                        <p>Batch Strength</p>
                        <p>{batchObject?.batchStrength}</p>
                    </div>
                </div>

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
                                <p>month</p>
                            </div>
                        </article>
                        <article
                            id="quaterly"
                            onClick={() => handlePlanChange("quaterly")}
                            className={
                                feesPlan.plan === "quaterly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Quarterly</h6>
                            <div>
                                <p>₹ {batchObject?.quaterlyFee} /</p>
                                <p>3 months</p>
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
                                <p>6 months</p>
                            </div>
                        </article>
                    </div>
                </footer>
            </article>

            {/* <article className="hidden md:block"> */}
            <article>
                <header>
                    <h3>Plan Summay</h3>
                    <div>
                        <p>Subscription Date</p>
                        <p>20-04-2023</p>
                    </div>
                </header>

                <div>
                    <div>
                        <p>Plan</p>
                        <p>{feesPlan.plan}</p>
                    </div>
                    <div>
                        <p>Subtotal</p>
                        <p>{feesPlan.subTotal}</p>
                    </div>
                    <div>
                        <p>Platform Fee</p>
                        <p>{feesPlan.platformFees}</p>
                    </div>
                    <div>
                        <p>Taxes</p>
                        <p>{feesPlan.taxes}</p>
                    </div>
                    <div>
                        <p>RFID</p>
                        <p>994281</p>
                    </div>
                </div>
                <div className="total-payment">
                    <p>Total</p>
                    <p>
                        {feesPlan.subTotal +
                            feesPlan.platformFees +
                            feesPlan.taxes}
                    </p>
                </div>

                <footer>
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
