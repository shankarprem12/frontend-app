import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";
import { Box, Stack, Typography } from "@mui/material";

import Dispute from "./Dispute";
import Content from "./Content";
import Payments from "./Payments";
import Cancellation from "./Cancellation";
import Registration from "./Registration";
import { SelectorInterface } from "../..";
import TermsOfService from "./TermsOfService";
import { TermsOfServicesSection } from "./style";
import SideDrawer from "../../Components/Admin/SideDrawer";
import { openCloseSidebar } from "../../Redux/Slices/SideDrawerSlice";

function TermsOfServices() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const showDrawer = selector.sidebarSlice.showDrawer;

    const [styleElement, setStyleElement] =
        useState<string>("terms-of-service");

    useEffect(() => {
        document.getElementById("terms-container")?.scroll({ top: 0 });
        dispatch(openCloseSidebar(false));
    }, [styleElement]);

    const closeDrawer = (booleanValue: boolean) =>
        dispatch(openCloseSidebar(booleanValue));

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
                        marginTop: "-20px",
                        marginBottom: "20px",
                    }}
                >
                    <Typography
                        variant="h5"
                        onClick={() => setStyleElement("terms-of-service")}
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
                            onClick={() => setStyleElement("registration")}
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
                            onClick={() => setStyleElement("payments")}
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
                            onClick={() => setStyleElement("cancellation")}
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
                            onClick={() => setStyleElement("content")}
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
                            onClick={() => setStyleElement("dispute")}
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
            <SideDrawer
                open={showDrawer}
                setOpen={closeDrawer}
                direction="left"
                width={250}
            >
                <Box
                    sx={{
                        backgroundColor: "var(--color-terms-side-bg)",
                        borderBottom: "2px solid #EBEBEB",
                    }}
                >
                    <CloseIcon
                        sx={{ margin: "0.75rem" }}
                        onClick={() => dispatch(openCloseSidebar(false))}
                    />
                </Box>
                <SideHeading />
            </SideDrawer>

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
