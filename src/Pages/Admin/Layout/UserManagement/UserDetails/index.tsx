import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useParams } from "react-router";
import { useSelector } from "react-redux";

import {
    Box,
    Chip,
    Stack,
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
import { boxShadow } from "../../index";
import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import { scrollToTop } from "../../../../../global";
import UserRoles from "../../../../../utils/UserRoles";
// import { useGetAllUsersQuery } from "../../../../../Redux/Api/api";

import CoachDetails from "../CoachProfile/CoachDetails";
import CoachEditForm from "../CoachProfile/CoachEditForm";
import PlayerDetails from "../PlayerProfile/PlayerDetails";
import PlayerEditForm from "../PlayerProfile/PlayerEditForm";
import PlayerSessionTable from "../PlayerProfile/PlayerSessionTable";

import avatarCoach from "../../../../../Assets/avatarCoach.webp";
import avatarPlayer from "../../../../../Assets/avatarPlayer.webp";
import SideDrawer from "../../../../../Components/Admin/SideDrawer";

const defaultValues = {
    fullName: "player name",
    dob: "10/08/1990",
    email: "hello_world@gmail.com",
    goals: "A basket ball player",
    gender: "male",
    injuries: "yes",
    injuriesDescription: "Hello world I am not injured.",
    healthIssues: "yes",
    healthIssuesDescription: "Hello world I don't have any issue.",
    phone: 9876543210,
};

const defaultValuesCoach = {
    fullName: "coach name",
    dob: "10/08/1990",
    email: "hello_world@gmail.com",
    goals: "A basket ball coach",
    gender: "male",
    injuries: "yes",
    injuriesDescription: "Hello world I am not injured.",
    healthIssues: "yes",
    healthIssuesDescription: "Hello world I don't have any issue.",
    phone: 9876543210,
};

function UserDetails() {
    const params = useParams();
    const [searchParams] = useSearchParams();
    const selector = useSelector((store: SelectorInterface) => store);
    const [open, setOpen] = useState<boolean>(false);

    const userRole = useMemo(() => {
        return searchParams.get("role");
    }, [searchParams]);

    const reqObj = {
        url: `${Urls.ADMIN_URL}/${Urls.ADMIN_USERS}/${params.id}/profile`,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    // const { data, isLoading } = useGetAllUsersQuery(reqObj);

    const isUserTypePlayer = userRole === UserRoles.PLAYER;

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleFormSubmit = (data: any) => {
        console.log("data", data);
    };

    const handleChangeProfile = () => {
        console.log("profile pic changed");
    };

    return (
        <Box
            component="section"
            sx={{
                width: "calc(100% + 48px)",
                marginLeft: "-1.5rem",
                marginTop: "-10px",
                padding: "16px 1.5rem",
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
                    {isUserTypePlayer ? "player" : "coach"} name's Profile
                    <FormHelperText sx={{ margin: "0 0 0 3px" }}>
                        This Profile details can be edited.
                    </FormHelperText>
                </Box>
                <Button
                    color="inherit"
                    startIcon={
                        <SvgIcon sx={{ fontSize: "1rem !important" }}>
                            <EditIcon />
                        </SvgIcon>
                    }
                    sx={{
                        textTransform: "capitalize",
                        borderRadius,
                        gap: "5px",

                        "& > span": { marginRight: 0 },
                    }}
                    onClick={() => setOpen(true)}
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
                        src={avatarCoach}
                    />
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: "1.2rem",
                            textTransform: "capitalize",
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",

                            "& > span": {
                                "&:first-of-type": {
                                    fontSize: "1.2rem",
                                    fontWeight: "var(--font500)",
                                },
                                "&:nth-of-type(2)": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                },
                                "&:nth-of-type(3)": {
                                    fontSize: "0.9rem",
                                    fontWeight: "var(--font400)",
                                    textTransform: "initial",
                                },
                            },
                        }}
                    >
                        <Box component="span">
                            {isUserTypePlayer ? "player" : "coach"} name
                        </Box>
                        <Box component="span">Gender</Box>
                        <Box component="span">+91-9876543210</Box>
                        <Box
                            component="div"
                            sx={{
                                display: "flex",
                                gap: "0.5rem",
                                marginLeft: "-5px",
                            }}
                        >
                            {["basketball", "cricket", "boxing", "chess"].map(
                                (sports) => {
                                    return (
                                        <Chip
                                            variant="outlined"
                                            size="small"
                                            key={sports}
                                            label={sports}
                                            sx={{
                                                textTransform: "capitalize",
                                                fontWeight: "var(--font300)",
                                            }}
                                        />
                                    );
                                }
                            )}
                        </Box>
                    </Typography>
                </Box>

                <Divider
                    sx={{ width: "calc(100% + 3rem)", marginLeft: "-1.5rem" }}
                />

                {isUserTypePlayer ? <PlayerDetails /> : <CoachDetails />}
            </Paper>

            {isUserTypePlayer ? (
                <PlayerSessionTable />
            ) : (
                "***[Will add Coach Batch Table]***"
            )}

            <SideDrawer open={open} setOpen={setOpen}>
                <Stack
                    component="div"
                    sx={{ padding: "0 2rem 2rem", width: "100%" }}
                    spacing={1}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontSize: "20px",
                            fontWeight: "var(--font500)",
                            textDecoration: "underline",
                            marginBottom: "1rem",
                        }}
                    >
                        Edit Details
                    </Typography>

                    {isUserTypePlayer ? (
                        <PlayerEditForm
                            handleChangeProfile={handleChangeProfile}
                            handleFormSubmit={handleFormSubmit}
                            defaultValues={defaultValues}
                            playerProfilePic={avatarPlayer}
                        />
                    ) : (
                        <CoachEditForm
                            handleChangeProfile={handleChangeProfile}
                            handleFormSubmit={handleFormSubmit}
                            defaultValues={defaultValuesCoach}
                            playerProfilePic={avatarCoach}
                        />
                    )}
                </Stack>
            </SideDrawer>
        </Box>
    );
}

export default UserDetails;
