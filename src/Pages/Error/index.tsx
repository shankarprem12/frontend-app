import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { Box, Button, Container, SvgIcon, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

import Paths from "../../utils/Paths";
import { borderRadius } from "../Admin/Layout";
import pageNotFound from "../../Assets/pageNotFound.webp";
import { setIsUserOn404Page } from "../../Redux/Slices/GetUserDetails";

function PageNotFound() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setIsUserOn404Page(true));

        return () => {
            dispatch(setIsUserOn404Page(false));
        };
    }, []);

    return (
        <Box
            component="main"
            sx={{
                alignItems: "center",
                display: "flex",
                flexGrow: 1,
                minHeight: "100vh",
            }}
        >
            <Container maxWidth="md">
                <Box
                    sx={{
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <Box
                        sx={{
                            mb: 3,
                            textAlign: "center",
                        }}
                    >
                        <img
                            alt="Under development"
                            src={pageNotFound}
                            style={{
                                display: "inline-block",
                                maxWidth: "100%",
                                width: 300,
                            }}
                        />
                    </Box>
                    <Typography
                        align="center"
                        sx={{
                            mb: 2,
                            fontSize: "2rem",
                            fontWeight: "var(--font600)",
                        }}
                        variant="h3"
                    >
                        404: The page you are looking for isn't here
                    </Typography>
                    <Typography
                        align="center"
                        color="text.secondary"
                        variant="body1"
                    >
                        You either tried some shady route or you came here by
                        mistake. Whichever it is, try using the navigation
                    </Typography>
                    <Button
                        startIcon={
                            <SvgIcon fontSize="small">
                                <KeyboardBackspaceIcon />
                            </SvgIcon>
                        }
                        sx={{ mt: 3, borderRadius, padding: "8px 22px" }}
                        disableElevation
                        variant="contained"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate(`${Paths.ADMIN}`);
                        }}
                        type="button"
                    >
                        Go back to Dashboard
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}

export default PageNotFound;
