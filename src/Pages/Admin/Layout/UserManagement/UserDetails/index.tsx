import { useEffect } from "react";
import { useParams } from "react-router";
import { Avatar, Box, Typography, Paper, Chip } from "@mui/material";

import { borderRadius } from "../../";
import { scrollToTop } from "../../../../../global";
import avatarAdmin from "../../../../../Assets/avatarAdmin.webp";

const sectionStyle = {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "2rem",
};

const boxShadow =
    "rgba(0, 0, 0, 0.1) 0px 5px 22px, rgba(0, 0, 0, 0.03) 0px 0px 0px 0.5px";

function UserDetails() {
    const params = useParams();

    useEffect(() => {
        scrollToTop();
    }, []);

    return (
        <Box
            component="section"
            sx={{
                backgroundColor: "white",
                width: "calc(100% + 48px)",
                marginLeft: "-24px",
                marginTop: "-10px",
                padding: "16px 24px",
            }}
        >
            <Box component="div" sx={sectionStyle}>
                <Paper
                    elevation={0}
                    sx={{
                        boxShadow,
                        borderRadius,
                        height: "max-content",
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}
                >
                    <Avatar
                        sx={{
                            width: "5rem",
                            height: "5rem",
                            marginBottom: "1rem",
                        }}
                        src={avatarAdmin}
                    />
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: "1.2rem",
                            fontWeight: "var(--font400)",
                            textTransform: "capitalize",
                            marginBottom: 3,
                        }}
                    >
                        {/* {params.id} */}
                        hello world
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "7px 9px",
                        }}
                    >
                        {["basketball", "cricket", "boxing", "chess"].map(
                            (sports) => {
                                return (
                                    <Chip
                                        label={sports}
                                        sx={{ textTransform: "capitalize" }}
                                    />
                                );
                            }
                        )}
                    </Box>
                </Paper>

                <Paper elevation={0} sx={{ boxShadow, borderRadius }}></Paper>
            </Box>
        </Box>
    );
}

export default UserDetails;
