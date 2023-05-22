import { useState, useEffect } from "react";

import { BatchDetailsDiv } from "./style";
import { scrollToTop } from "../../../global";
import sportLogo from "../../../Assets/sportLogo.svg";
import ButtonCustom from "../../../Components/ButtonCustom";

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
        plan: "quarterly",
        subTotal: batchObject?.quaterlyFee,
        platformFees: 600,
        taxes: 350,
    };
    const halfYearlyFeesPlan = {
        subscriptionDate: "10-04-2023",
        plan: "half-yearly",
        subTotal: batchObject?.halfYearlyFee,
        platformFees: 800,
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
                                <p>₹ {batchObject?.monthlyFee} /</p>
                                <p>month</p>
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
                                <p>₹ {batchObject?.quaterlyFee} /</p>
                                <p>3 months</p>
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
