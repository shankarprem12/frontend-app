import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Box, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { closeSidebar } from "../../Redux/Slices/SideDrawerSlice";

import { PrivacyPolicySection } from "./style";
import PrivacyPolicyData from "./PrivacyPolicyData";
import InformationData from "./InformationData";
import SportzentricUsesData from "./SportzentricUsesData";
import ManagingData from "./ManagingData";
import RightsData from "./RightsData";
import SidebarComponent from "../../Components/SidebarComponent";
import HowInformationIsSharedData from "./HowInformationIsSharedData";

function PrivacyPolicy() {
    const [sidebar, setSidebar] = useState(false);
    const dispatch = useDispatch();
    const [styleElement, setStyleElement] = useState<string>("privacy-policy");
    useEffect(() => {
        document.getElementById("privacy-container")?.scroll({ top: 0 });
        dispatch(closeSidebar(false));
    }, [styleElement]);

    const GetPrivacyPolicyData = (): JSX.Element | null => {
        switch (styleElement) {
            case "privacy-policy":
                return <PrivacyPolicyData />;
            case "information":
                return <InformationData />;
            case "sportZentric-uses-information":
                return <SportzentricUsesData />;
            case "how-information-is-shared":
                return <HowInformationIsSharedData />;
            case "managing":
                return <ManagingData />;
            case "rights":
                return <RightsData />;
            default:
                return null;
        }
    };

    const SideHeading = (): JSX.Element => {
        return (
            <Stack
                spacing={2}
                sx={{
                    padding: "2rem",
                    backgroundColor: "var(--color-terms-side-bg)",
                    color: "#737375",
                }}
                fontWeight="var(--font500)"
                height="calc(100vh - 80px)"
            >
                <Stack
                    sx={{
                        cursor: "pointer",
                        marginTop: "20px",
                        marginBottom: "20px",
                    }}
                >
                    <Typography
                        variant="h5"
                        onClick={() => setStyleElement("privacy-policy")}
                        className={
                            styleElement === "privacy-policy"
                                ? "active-link"
                                : ""
                        }
                    >
                        Privacy Policy
                    </Typography>
                </Stack>
                <Stack spacing={2}>
                    <Stack sx={{ cursor: "pointer" }}>
                        <Typography
                            variant="subtitle1"
                            onClick={() => setStyleElement("information")}
                            className={
                                styleElement === "information"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            1. Information SportZentric collects
                        </Typography>
                    </Stack>
                    <Stack sx={{ cursor: "pointer" }}>
                        <Typography
                            variant="subtitle1"
                            onClick={() =>
                                setStyleElement("sportZentric-uses-information")
                            }
                            className={
                                styleElement === "sportZentric-uses-information"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            2. How SportZentric Uses Information
                        </Typography>
                    </Stack>
                    <Stack>
                        <Typography
                            variant="subtitle1"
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
                        </Typography>
                    </Stack>
                    <Stack sx={{ cursor: "pointer" }}>
                        <Typography
                            variant="subtitle1"
                            onClick={() => setStyleElement("managing")}
                            className={
                                styleElement === "managing" ? "active-link" : ""
                            }
                        >
                            4. Managing Your Settings
                        </Typography>
                    </Stack>
                    <Stack sx={{ cursor: "pointer" }}>
                        <Typography
                            variant="subtitle1"
                            onClick={() => setStyleElement("rights")}
                            className={
                                styleElement === "rights" ? "active-link" : ""
                            }
                        >
                            5. Your Rights and our Legal Bases
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
        );
    };

    return (
        <PrivacyPolicySection>
            <SidebarComponent setOpen={setSidebar} width={250}>
                <Box
                    sx={{
                        backgroundColor: "var(--color-terms-side-bg)",
                        borderBottom: "2px solid #EBEBEB",
                    }}
                >
                    <CloseIcon
                        sx={{ margin: "0.75rem" }}
                        onClick={() => dispatch(closeSidebar(false))}
                    />
                </Box>
                <SideHeading />
            </SidebarComponent>
            <div id="side-navbar">
                <SideHeading />
            </div>
            <div id="content-container">
                <div id="privacy-container">
                    <GetPrivacyPolicyData />
                </div>
            </div>
        </PrivacyPolicySection>
    );
}

export default PrivacyPolicy;
