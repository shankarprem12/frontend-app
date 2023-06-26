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
import { useGetSingleUserDetailsQuery } from "../../../../../Redux/Api/api";

import CoachDetails from "../CoachProfile/CoachDetails";
import CoachEditForm from "../CoachProfile/CoachEditForm";
import PlayerDetails from "../PlayerProfile/PlayerDetails";
import PlayerEditForm from "../PlayerProfile/PlayerEditForm";
import PlayerSessionTable from "../PlayerProfile/PlayerSessionTable";

import Loader from "../../../../../Components/Loader";
import verify from "../../../../../Assets/verify.svg";
import avatarCoach from "../../../../../Assets/avatarCoach.webp";
import avatarPlayer from "../../../../../Assets/avatarPlayer.webp";
import SideDrawer from "../../../../../Components/Admin/SideDrawer";
import AdminTooltip from "../../../../../Components/Admin/AdminTooltip";
import CoachBatchesTable from "../CoachProfile/CoachBatchTable";

const defaultValues = {
    fullName: "",
    dob: "",
    email: "",
    phone: "",
    goals: "",
    gender: "",
    preferredSports: "",
    injuries: "",
    injuriesDescription: "",
    healthIssues: "",
    healthIssuesDescription: "",
};

const defaultValuesCoach = {
    fullName: "",
    dob: "",
    ifsc: "",
    upiId: "",
    email: "",
    phone: "",
    gender: "",
    idProof: "",
    bankName: "",
    accountNo: "",
    sportsExpertise: "",
    trainingLocations: "",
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
        url: `${Urls.ADMIN_URL}/${Urls.ADMIN_USERS}/${params.id}/profile?role=${userRole}`,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { data, isLoading } = useGetSingleUserDetailsQuery(reqObj);
    const userDetails = data?.data;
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
        <>
            {isLoading ? (
                <Loader />
            ) : (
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
                            {userDetails?.fullName}'s Profile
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
                            padding: "1.5rem 1.5rem 0.2rem",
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
                                src={userDetails?.profileImageUrl}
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
                                <Box
                                    component="span"
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px",
                                    }}
                                >
                                    {userDetails?.fullName}
                                    {userDetails?.isProfileComplete && (
                                        <AdminTooltip title="Profile is complete">
                                            <img
                                                src={verify}
                                                alt="profile-completed"
                                                style={{ width: "1.3rem" }}
                                            />
                                        </AdminTooltip>
                                    )}
                                </Box>
                                <Box component="span">
                                    {userDetails?.gender}
                                </Box>
                                <Box component="span">{userDetails?.email}</Box>
                                <Box
                                    component="div"
                                    sx={{
                                        display: "flex",
                                        gap: "0.5rem",
                                        marginLeft: "-5px",
                                    }}
                                >
                                    {(
                                        userDetails?.preferredSports ||
                                        userDetails?.sportsExperties
                                    ).map((sports: any) => {
                                        return (
                                            <Chip
                                                variant="outlined"
                                                size="small"
                                                key={sports._id}
                                                label={sports.name}
                                                sx={{
                                                    textTransform: "capitalize",
                                                    fontWeight:
                                                        "var(--font300)",
                                                }}
                                            />
                                        );
                                    })}
                                </Box>
                            </Typography>
                        </Box>

                        <Divider
                            sx={{
                                width: "calc(100% + 3rem)",
                                marginLeft: "-1.5rem",
                            }}
                        />

                        {isUserTypePlayer ? (
                            <>
                                <PlayerDetails userDetails={userDetails} />
                                <PlayerSessionTable
                                    sessions={userDetails?.sessions}
                                />
                            </>
                        ) : (
                            <>
                                <CoachDetails userDetails={userDetails} />
                                <CoachBatchesTable
                                    batches={userDetails?.batches}
                                />
                            </>
                        )}
                    </Paper>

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
            )}
        </>
    );
}

export default UserDetails;
