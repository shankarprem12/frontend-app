import { useState, Suspense, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Container } from "@mui/material";

import {
    ProfilePlayerDiv,
    CompleteProfileDiv,
    ProfileProgressDiv,
} from "./style";
import MySession from "./MySession";
import Urls from "../../../../utils/Urls";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import UserRoles from "../../../../utils/UserRoles";
import DetailsHomePlayer from "./DetailsHomePlayer";
import { useUpdateProfilePicMutation } from "../../../../Redux/Api/api";

import {
    BANNER,
    PROFILE,
    MY_SESSION,
    ACCEPT_IMAGE_TYPE,
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../global";
import verify from "../../../../Assets/verify.svg";
import coachProfilePic from "../../../../Assets/coachProfilePic.svg";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";

import Loader from "../../../../Components/Loader";
import TooltipCustom from "../../../../Components/Tooltip";
import ButtonCustom from "../../../../Components/ButtonCustom";
import ProfileTabination from "../../../../Components/ProfileTabination";
import { setUserTabination } from "../../../../Redux/Slices/GetUserDetails";

function DetailsPlayer() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [updateProfilePic, { isLoading }] = useUpdateProfilePicMutation();

    const [type, setType] = useState<string>("");
    const [tabination, setTabination] = useState<string>(PROFILE);

    const progressValue = selector.getUserDetailsSlice.userData
        .isProfileComplete
        ? 100
        : 40;
    const pathIsProfileDetails =
        urlLocation.pathname === `${Paths.PROFILE}/${Paths.PERSONAL_DETAILS}`;
    const isEditingPage =
        urlLocation.pathname === `${Paths.PROFILE}/${Paths.PERSONAL_DETAILS}`;
    const data = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const userTabination = selector.getUserDetailsSlice.userTabination;

    useEffect(() => {
        if (userTabination) {
            setTabination(userTabination);
        }

        return () => {
            dispatch(setUserTabination(""));
        };
    }, []);

    const handleChangeProfileImages = async (
        e: any,
        type: string,
        msg: string
    ) => {
        e.preventDefault();
        const image = e.target.files[0];
        const maxSize = 5242880;

        if (image.size > maxSize) {
            openSnackbarFunction(dispatch, "Maximum file size is 5MB", "error");
            e.target.value = null;
            return;
        }

        const rawData = {
            role: UserRoles.PLAYER,
            playerId: data._id,
            uploadType: type,
            ...(type === PROFILE
                ? { profileImage: image }
                : { bannerImage: image }),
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
            setType(type);
            const response: any = await updateProfilePic(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(dispatch, msg, "success");
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.message || error?.data?.message),
                "error"
            );
        }
    };

    return (
        <ProfilePlayerDiv
            addPadding={pathIsProfileDetails}
            bannerUrl={data?.bannerImageUrl}
        >
            <header>
                <Container>
                    <div>
                        <img
                            src={data?.profileImageUrl || coachProfilePic}
                            alt="player"
                        />
                        {isEditingPage && (
                            <label
                                htmlFor="update-dp"
                                style={{
                                    cursor: isLoading ? "default" : "pointer",
                                }}
                            >
                                {isLoading && type === PROFILE ? (
                                    <Loader minHeight="15px" color="inherit" />
                                ) : (
                                    <TooltipCustom
                                        title="Edit profile picture"
                                        placement="top"
                                        children={
                                            <img
                                                src={profileEditIcon}
                                                alt="edit"
                                            />
                                        }
                                    />
                                )}
                            </label>
                        )}
                        <input
                            type="file"
                            id="update-dp"
                            accept={ACCEPT_IMAGE_TYPE}
                            disabled={isLoading}
                            style={{ display: "none" }}
                            onChange={(e) =>
                                handleChangeProfileImages(
                                    e,
                                    PROFILE,
                                    "Profile picture updated"
                                )
                            }
                        />
                    </div>

                    <div className="col-span-2">
                        <h1>
                            <span>{data.fullName}</span>
                            {data?.isProfileComplete && (
                                <TooltipCustom
                                    title="Profile Completed"
                                    placement="top"
                                    children={
                                        <img src={verify} alt="verified" />
                                    }
                                />
                            )}
                        </h1>
                        <p>{data?.preferredSports[0]?.name} Player</p>

                        {!pathIsProfileDetails && (
                            <ProfileProgressDiv
                                isProfileComplete={
                                    selector.getUserDetailsSlice.userData
                                        .isProfileComplete
                                }
                            >
                                {!data.isProfileComplete && (
                                    <>
                                        <div className="profile-progress-value">
                                            <p>{progressValue}%</p>
                                            <progress
                                                id="file"
                                                value={progressValue}
                                                max="100"
                                            />
                                        </div>

                                        <ButtonCustom
                                            type="button"
                                            name="complete your profile"
                                            padding="6px 12px 6px 8px"
                                            disabled={false}
                                            applyWidth={false}
                                            fontSize="12px"
                                            onClick={() =>
                                                navigate(Paths.PERSONAL_DETAILS)
                                            }
                                        />
                                    </>
                                )}
                            </ProfileProgressDiv>
                        )}

                        {isEditingPage && (
                            <label
                                className="md:col-start-4 md:col-end-6 "
                                htmlFor="update-banner"
                                style={{
                                    cursor: isLoading ? "default" : "pointer",
                                }}
                            >
                                {isLoading && type === BANNER ? (
                                    <Loader minHeight="45px" color="inherit" />
                                ) : (
                                    <TooltipCustom
                                        title="Edit cover photo"
                                        placement="top"
                                        children={
                                            <img
                                                src={profileEditIcon}
                                                alt="edit"
                                            />
                                        }
                                    />
                                )}
                            </label>
                        )}
                        <input
                            type="file"
                            id="update-banner"
                            accept={ACCEPT_IMAGE_TYPE}
                            disabled={isLoading}
                            style={{ display: "none" }}
                            onChange={(e) =>
                                handleChangeProfileImages(
                                    e,
                                    BANNER,
                                    "Cover photo updated"
                                )
                            }
                        />

                        {pathIsProfileDetails && (
                            <CompleteProfileDiv>
                                <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                    personal details
                                </NavLink>
                            </CompleteProfileDiv>
                        )}
                    </div>
                </Container>
            </header>

            {pathIsProfileDetails ? null : (
                <ProfileTabination
                    link1={PROFILE}
                    link2={MY_SESSION}
                    addActive1={tabination === PROFILE}
                    addActive2={tabination === MY_SESSION}
                    setTabination={setTabination}
                />
            )}

            <section>
                {pathIsProfileDetails ? (
                    <Suspense fallback={<Loader minHeight="50vh" />}>
                        <Outlet />
                    </Suspense>
                ) : tabination === PROFILE ? (
                    <DetailsHomePlayer />
                ) : tabination === MY_SESSION ? (
                    <MySession />
                ) : null}
            </section>
        </ProfilePlayerDiv>
    );
}

export default DetailsPlayer;
