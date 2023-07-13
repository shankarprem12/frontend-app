import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import Paths from "../../utils/Paths";
import { TermsOfServicesSection } from "./style";
import TermsOfService from "./TermsOfService";
import Registration from "./Registration";
import Payments from "./Payments";
import Cancellation from "./Cancellation";
import Content from "./Content";
import Dispute from "./Dispute";

function TermsOfServices() {
    const [styleElement, setStyleElement] =
        useState<string>("terms-of-service");

    useEffect(() => {
        document.getElementById("terms-container")?.scroll({ top: 0 });
    }, [styleElement]);

    const GetTermsOfServiceData = (): JSX.Element | null => {
        if (styleElement === "terms-of-service") {
            return <TermsOfService />;
        } else if (styleElement === "registration") {
            return <Registration />;
        } else if (styleElement === "payments") {
            return <Payments />;
        } else if (styleElement === "cancellation") {
            return <Cancellation />;
        } else if (styleElement === "content") {
            return <Content />;
        } else if (styleElement === "dispute") {
            return <Dispute />;
        } else return null;
    };

    return (
        <TermsOfServicesSection>
            <div id="side-navbar">
                <h1
                    onClick={() => setStyleElement("terms-of-service")}
                    className={
                        styleElement === "terms-of-service" ? "active-link" : ""
                    }
                >
                    <a> Terms of Service</a>
                </h1>
                <ul>
                    <li>
                        <h3
                            onClick={() => setStyleElement("registration")}
                            className={
                                styleElement === "registration"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            <a> 1. Registration and Accounts</a>
                        </h3>
                    </li>
                    <li>
                        <h3
                            onClick={() => setStyleElement("payments")}
                            className={
                                styleElement === "payments" ? "active-link" : ""
                            }
                        >
                            <a> 2. Payments and Fees</a>
                        </h3>
                    </li>
                    <li>
                        <h3
                            onClick={() => setStyleElement("cancellation")}
                            className={
                                styleElement === "cancellation"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            <a> 3. Cancellation</a>
                        </h3>
                    </li>
                    <li>
                        <h3
                            onClick={() => setStyleElement("content")}
                            className={
                                styleElement === "content" ? "active-link" : ""
                            }
                        >
                            <a> 4. Content and Conduct</a>
                        </h3>
                    </li>
                    <li>
                        <h3
                            onClick={() => setStyleElement("dispute")}
                            className={
                                styleElement === "dispute" ? "active-link" : ""
                            }
                        >
                            <a> 5. Dispute Resolution</a>
                        </h3>
                    </li>
                </ul>
            </div>
            <div id="content-container">
                <div id="terms-container">
                    <GetTermsOfServiceData />
                </div>
            </div>
        </TermsOfServicesSection>
    );
}

export default TermsOfServices;
