import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
    Box,
    Chip,
    Paper,
    Avatar,
    Button,
    SvgIcon,
    Divider,
    Typography,
    FormHelperText,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

import { borderRadius } from "../../";
import { scrollToTop } from "../../../../../global";
import avatarAdmin from "../../../../../Assets/avatarAdmin.webp";
import SideDrawer from "../../../../../Components/Admin/SideDrawer";

const boxShadow =
    "rgba(0, 0, 0, 0.07) 0px 5px 22px, rgba(0, 0, 0, 0.03) 0px 0px 0px 0.5px";

const defaultValues = {
    fullName: "player name",
    dob: "10/08/1990",
    email: "hello_world@gmail.com",
    goals: "A basket ball player",
    gender: "male",
    injuries: "yes",
    injuriesDescription: "Hello world I am not injured.",
    healthIssues: "yes",
    healthIssuesDescription: "Hello world I don't have any health issue.",
    phone: 9876543210,
};

function UserDetails() {
    const params = useParams();
    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleEditClick = () => {
        setOpen(true);
    };

    return (
        <Box
            component="section"
            sx={{
                width: "calc(100% + 48px)",
                marginLeft: "-1.5rem",
                marginTop: "-10px",
                padding: "16px 2.4rem",
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontSize: "1.5rem",
                    fontWeight: "var(--font500)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textTransform: "capitalize",
                    mb: 2,
                }}
            >
                <Box>
                    player name's Profile
                    <FormHelperText sx={{ margin: "0 0 0 3px" }}>
                        This profile can be edited.
                    </FormHelperText>
                </Box>
                <Button
                    color="inherit"
                    variant="outlined"
                    startIcon={
                        <SvgIcon fontSize="small">
                            <EditIcon />
                        </SvgIcon>
                    }
                    sx={{
                        textTransform: "capitalize",
                        borderRadius,
                        padding: "8px",
                    }}
                    onClick={handleEditClick}
                >
                    Edit details
                </Button>
            </Typography>

            <Paper
                sx={{
                    boxShadow,
                    borderRadius,
                    padding: "1.5rem 1.5rem 2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <Avatar
                        sx={{
                            width: "5rem",
                            height: "5rem",
                        }}
                        src={avatarAdmin}
                    />
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: "1.2rem",
                            textTransform: "capitalize",

                            "& span": {
                                display: "inline-block",
                                marginBottom: "2px",

                                "&:first-of-type": {
                                    fontSize: "1.2rem",
                                    fontWeight: "var(--font500)",
                                },
                                "&:nth-of-type(2)": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                },
                                "&:last-of-type": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                    textTransform: "initial",
                                },
                            },
                        }}
                    >
                        <Box component="span">player name</Box> <br />
                        <Box component="span">Male</Box> <br />
                        <Box component="span">hello_world@gmail.com</Box>
                    </Typography>
                </Box>

                <Divider
                    sx={{ width: "calc(100% + 3rem)", marginLeft: "-1.5rem" }}
                />

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(5, 1fr)",
                        gap: "2rem",
                    }}
                >
                    <Box>
                        <KeyTypography>Full Name</KeyTypography>
                        <ValueTypography>
                            <span style={{ textTransform: "capitalize" }}>
                                player name
                            </span>
                        </ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Date of birth</KeyTypography>
                        <ValueTypography>10/08/1995</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Phone No.</KeyTypography>
                        <ValueTypography>+91-9876543210</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Gender</KeyTypography>
                        <ValueTypography>Male</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Goal</KeyTypography>
                        <ValueTypography>A basket ball player</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Preferred Sports</KeyTypography>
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
                                            variant="outlined"
                                            key={sports}
                                            label={sports}
                                            sx={{ textTransform: "capitalize" }}
                                        />
                                    );
                                }
                            )}
                        </Box>
                    </Box>
                    <Box>
                        <KeyTypography>Email</KeyTypography>
                        <ValueTypography>hello_world@gmail.com</ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Past Injury / Injuries</KeyTypography>
                        <ValueTypography>
                            Hello world I am not injured.
                        </ValueTypography>
                    </Box>
                    <Box>
                        <KeyTypography>Past Health Issues</KeyTypography>
                        <ValueTypography>
                            Hello world I don't have any health issue.
                        </ValueTypography>
                    </Box>
                </Box>
            </Paper>

            <SideDrawer
                open={open}
                setOpen={setOpen}
                defaultValues={defaultValues}
            />
        </Box>
    );
}

export default UserDetails;

const KeyTypography = ({ children }: any) => (
    <Typography sx={{ fontWeight: "var(--font500)" }}>{children}</Typography>
);

const ValueTypography = ({ children }: any) => (
    <Typography>{children}</Typography>
);
