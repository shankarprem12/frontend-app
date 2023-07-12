import { useState, useEffect } from "react";

import { PrivacyPolicySection } from "./style";
import PrivacyPolicyData from "./PrivacyPolicyData";
import InformationData from "./InformationData";
import SportzentricUsesData from "./SportzentricUsesData";
import HowInformationIsSharedData from "./HowInformationIsSharedData";
import ManagingData from "./ManagingData";
import RightsData from "./RightsData";

function PrivacyPolicy() {
    const [styleElement, setStyleElement] = useState<string>("privacy-policy");
    useEffect(() => {
        document.getElementById("privacy-container")?.scroll({ top: 0 });
    }, [styleElement]);

    const GetPrivacyPolicyData = (): JSX.Element | null => {
        if (styleElement === "privacy-policy") {
            return <PrivacyPolicyData />;
        } else if (styleElement === "information") {
            return <InformationData />;
        } else if (styleElement === "sportZentric-uses-information") {
            return <SportzentricUsesData />;
        } else if (styleElement === "how-information-is-shared") {
            return <HowInformationIsSharedData />;
        } else if (styleElement === "managing") {
            return <ManagingData />;
        } else if (styleElement === "rights") {
            return <RightsData />;
        } else return null;
    };

    return (
        <>
            <PrivacyPolicySection>
                <div id="side-navbar">
                    <h1
                        onClick={() => setStyleElement("privacy-policy")}
                        className={
                            styleElement === "privacy-policy"
                                ? "active-link"
                                : ""
                        }
                    >
                        Privacy Policy
                    </h1>
                    <ul>
                        <li>
                            <h3
                                onClick={() => setStyleElement("information")}
                                className={
                                    styleElement === "information"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                1. Information SportZentric collects
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() =>
                                    setStyleElement(
                                        "sportZentric-uses-information"
                                    )
                                }
                                className={
                                    styleElement ===
                                    "sportZentric-uses-information"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                2. How SportZentric Uses Information
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() =>
                                    setStyleElement("how-information-is-shared")
                                }
                                className={
                                    styleElement === "how-information-is-shared"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                3. How Information is shared
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() => setStyleElement("managing")}
                                className={
                                    styleElement === "managing"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                4. Managing Your Settings
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() => setStyleElement("rights")}
                                className={
                                    styleElement === "rights"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                5. Your Rights and our Legal Bases
                            </h3>
                        </li>
                    </ul>
                </div>
                <div id="content-container">
                    <div id="privacy-container">
                        <GetPrivacyPolicyData />
                    </div>
                </div>
            </PrivacyPolicySection>
        </>
    );
}

export default PrivacyPolicy;
