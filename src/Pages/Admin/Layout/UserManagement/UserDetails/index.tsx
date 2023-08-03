import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";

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
import UserRoles from "../../../../../utils/UserRoles";

import {
    scrollToTop,
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../../global";
import {
    useUpdateProfilePicMutation,
    useGetSingleUserDetailsQuery,
} from "../../../../../Redux/Api/api";
import CoachDetails from "../CoachProfile/CoachDetails";
import CoachEditForm from "../CoachProfile/CoachEditForm";
import PlayerDetails from "../PlayerProfile/PlayerDetails";
import PlayerEditForm from "../PlayerProfile/PlayerEditForm";
import PlayerSessionTable from "../PlayerProfile/PlayerSessionTable";

import verify from "../../../../../Assets/verify.svg";
import Loader from "../../../../../Components/Loader";
import CoachBatchesTable from "../CoachProfile/CoachBatchTable";
import SideDrawer from "../../../../../Components/Admin/SideDrawer";
import AdminTooltip from "../../../../../Components/Admin/AdminTooltip";

function UserDetails() {
    const params = useParams();
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const selector = useSelector((store: SelectorInterface) => store);

    const [open, setOpen] = useState<boolean>(false);
    const [userDpBlobUrl, setUserDpBlobUrl] = useState<string>("");
    const userAccessToken = selector.authSlice.userAccessToken;

    const userRole = useMemo(() => {
        return searchParams.get("role");
    }, [searchParams]);

    const reqObj = {
        url: `${Urls.ADMIN_URL}/${Urls.ADMIN_USERS}/${params.id}/profile?role=${userRole}`,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { isLoading, currentData } = useGetSingleUserDetailsQuery(reqObj, {
        refetchOnMountOrArgChange: true,
    });

    const [updateProfilePic, { isLoading: isProfilePicUpdating }] =
        useUpdateProfilePicMutation();

    const userDetails = currentData?.data;
    const isUserTypePlayer = userRole === UserRoles.PLAYER;

    useEffect(() => {
        scrollToTop();
    }, []);

    useEffect(() => {
        if (userDetails?.profileImageUrl) {
            setUserDpBlobUrl(userDetails?.profileImageUrl);
        }
    }, [userDetails]);

    const handleChangeProfile = async (e: any) => {
        e.preventDefault();
        const image = e.target.files[0];
        const maxSize = 1048580;

        if (image.size > maxSize) {
            openSnackbarFunction(dispatch, "Maximum file size is 1MB", "error");
            e.target.value = null;
            return;
        }

        const rawData = {
            role: userRole,
            uploadType: "profile",
            profileImage: image,
            ...(isUserTypePlayer
                ? { playerId: userDetails._id }
                : { coachId: userDetails._id }),
        };

        const finalFormData = convertObjectToFormData(rawData);
        const reqObject = {
            url: Urls.UPDATE_PROFILE_PIC,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalFormData,
        };

        try {
            const response: any = await updateProfilePic(reqObject).unwrap();
            if (response?.success) {
                setUserDpBlobUrl(URL.createObjectURL(image));
                openSnackbarFunction(
                    dispatch,
                    "Profile picture updated",
                    "success"
                );
            }
        } catch (error: any) {
            console.log(error);
            e.target.value = null;
            openSnackbarFunction(dispatch, String(error.data.message), "error");
        }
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
                            {userDetails?.fullName}'s Profile{" "}
                            {userDetails?.isBlacklisted && (
                                <strong
                                    style={{ color: "red", fontSize: "1rem" }}
                                >
                                    {" "}
                                    [ BLACKLISTED ]
                                </strong>
                            )}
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
                                    {userDetails?.gender}{" "}
                                    <span
                                        style={{ textTransform: "lowercase" }}
                                    >
                                        ({userRole})
                                    </span>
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
                                    )?.map((sports: any) => (
                                        <Chip
                                            variant="outlined"
                                            size="small"
                                            key={sports._id}
                                            label={sports.name}
                                            sx={{
                                                textTransform: "capitalize",
                                                fontWeight: "var(--font300)",
                                            }}
                                        />
                                    ))}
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
                                    setOpen={setOpen}
                                    userDpBlobUrl={userDpBlobUrl}
                                    isLoading={isProfilePicUpdating}
                                    handleChangeProfile={handleChangeProfile}
                                />
                            ) : (
                                <CoachEditForm
                                    setOpen={setOpen}
                                    userDpBlobUrl={userDpBlobUrl}
                                    isLoading={isProfilePicUpdating}
                                    handleChangeProfile={handleChangeProfile}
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
