import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Box, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import Paths from "../../utils/Paths";
import { TermsOfServicesSection } from "./style";
import TermsOfService from "./TermsOfService";
import Registration from "./Registration";
import Payments from "./Payments";
import Cancellation from "./Cancellation";
import Content from "./Content";
import Dispute from "./Dispute";
import SidebarComponent from "../../Components/SidebarComponent";
import { Typography } from "@material-ui/core";
import { useDispatch } from "react-redux";
import { closeSidebar } from "../../Redux/Slices/SideDrawerSlice";

function TermsOfServices() {
    const [sidebar, setSidebar] = useState(false);
    const dispatch = useDispatch();
    const [styleElement, setStyleElement] =
        useState<string>("terms-of-service");

    useEffect(() => {
        document.getElementById("terms-container")?.scroll({ top: 0 });
    }, [styleElement]);

    const GetTermsOfServiceData = (): JSX.Element | null => {
        switch (styleElement) {
            case "terms-of-service":
                return <TermsOfService />;
            case "registration":
                return <Registration />;
            case "payments":
                return <Payments />;
            case "cancellation":
                return <Cancellation />;
            case "content":
                return <Content />;
            case "dispute":
                return <Dispute />;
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
                        onClick={() => {
                            setStyleElement("terms-of-service");
                            dispatch(closeSidebar(false));
                        }}
                        className={
                            styleElement === "terms-of-service"
                                ? "active-link"
                                : ""
                        }
                    >
                        Terms of Service
                    </Typography>
                </Stack>
                <Stack spacing={2}>
                    <Stack
                        sx={{
                            cursor: "pointer",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            onClick={() => {
                                setStyleElement("registration");
                                dispatch(closeSidebar(false));
                            }}
                            className={
                                styleElement === "registration"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            1. Registration and Accounts
                        </Typography>
                    </Stack>
                    <Stack
                        sx={{
                            cursor: "pointer",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            onClick={() => {
                                setStyleElement("payments");
                                dispatch(closeSidebar(false));
                            }}
                            className={
                                styleElement === "payments" ? "active-link" : ""
                            }
                        >
                            2. Payments and Fees
                        </Typography>
                    </Stack>
                    <Stack
                        sx={{
                            cursor: "pointer",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            onClick={() => {
                                setStyleElement("cancellation");
                                dispatch(closeSidebar(false));
                            }}
                            className={
                                styleElement === "cancellation"
                                    ? "active-link"
                                    : ""
                            }
                        >
                            3. Cancellation
                        </Typography>
                    </Stack>
                    <Stack
                        sx={{
                            cursor: "pointer",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            onClick={() => {
                                setStyleElement("content");
                                dispatch(closeSidebar(false));
                            }}
                            className={
                                styleElement === "content" ? "active-link" : ""
                            }
                        >
                            4. Content and Conduct
                        </Typography>
                    </Stack>
                    <Stack
                        sx={{
                            cursor: "pointer",
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            onClick={() => {
                                setStyleElement("dispute");
                                dispatch(closeSidebar(false));
                            }}
                            className={
                                styleElement === "dispute" ? "active-link" : ""
                            }
                        >
                            5. Dispute Resolution
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
        );
    };

    return (
        <TermsOfServicesSection>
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
                <div id="terms-container">
                    <GetTermsOfServiceData />
                </div>
            </div>
        </TermsOfServicesSection>
    );
}

export default TermsOfServices;
