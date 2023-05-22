import { useState, useEffect } from "react";

import { BatchDetailsDiv } from "./style";
import { scrollToTop } from "../../../global";
import sportLogo from "../../../Assets/sportLogo.svg";
import ButtonCustom from "../../../Components/ButtonCustom";

function BatchDetails() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const monthlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "monthly",
        subTotal: 4000,
        platformFees: 400,
        taxes: 200,
    };
    const quarterlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "quarterly",
        subTotal: 12000,
        platformFees: 800,
        taxes: 300,
    };
    const halfYearlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "half-yearly",
        subTotal: 24000,
        platformFees: 1000,
        taxes: 500,
    };

    const [feesPlan, setFeesPlan] = useState(monthlyFeesPlan);

    const handlePlanChange = (plan: string) => {
        plan === "quarterly-fees"
            ? setFeesPlan(quarterlyFeesPlan)
            : plan === "half-yearly-fees"
            ? setFeesPlan(halfYearlyFeesPlan)
            : plan === "monthly-fees"
            ? setFeesPlan(monthlyFeesPlan)
            : null;
    };

    return (
        <BatchDetailsDiv>
            <article>
                <header>
                    <img src={sportLogo} alt="sport-logo" />
                    <div>
                        <h3>batch 1</h3>
                        <h4>football</h4>
                    </div>
                </header>

                <div>
                    <div>
                        <p>Gender</p>
                        <p>Male</p>
                    </div>
                    <div>
                        <p>Age Group</p>
                        <p>18-24</p>
                    </div>
                    <div>
                        <p>Time Slot</p>
                        <p>Morning 07:00 AM - 08:00 AM</p>
                    </div>
                    <div>
                        <p>Venue</p>
                        <p>Noida Stadium</p>
                    </div>
                    <div>
                        <p>Batch Strength</p>
                        <p>50</p>
                    </div>
                </div>

                <footer>
                    <h5>Choose Your Plan</h5>
                    <div>
                        <article
                            id="monthly-fees"
                            onClick={() => handlePlanChange("monthly-fees")}
                            className={
                                feesPlan.plan === "monthly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Monthly</h6>
                            <div>
                                <p>₹ 4000 /</p>
                                <p>per month</p>
                            </div>
                        </article>
                        <article
                            id="quarterly-fees"
                            onClick={() => handlePlanChange("quarterly-fees")}
                            className={
                                feesPlan.plan === "quarterly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Quarterly</h6>
                            <div>
                                <p>₹ 12000 /</p>
                                <p>per month</p>
                            </div>
                        </article>
                        <article
                            id="half-yearly-fees"
                            onClick={() => handlePlanChange("half-yearly-fees")}
                            className={
                                feesPlan.plan === "half-yearly"
                                    ? "active-amount"
                                    : ""
                            }
                        >
                            <h6>Half-Yearly</h6>
                            <div>
                                <p>₹ 24000 /</p>
                                <p>per month</p>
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
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={() => null}
                    />
                </footer>
            </article>
        </BatchDetailsDiv>
    );
}

export default BatchDetails;
