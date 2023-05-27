import { useState, Suspense, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";

import {
    CompleteProfileDiv,
    ProfilePlayerDiv,
    ProfileProgressDiv,
} from "./style";
import MySession from "./MySession";
import Urls from "../../../../utils/Urls";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import DetailsHomePlayer from "./DetailsHomePlayer";
import { useUpdateProfilePicMutation } from "../../../../Redux/Api/api";

import {
    MY_SESSION,
    PROFILE,
    convertObjectToFormData,
    openSnackbarFunction,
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
    const [userDpBlobUrl, setUserDpBlobUrl] = useState<string>("");
    const [userBannerBlobUrl, setUserBannerBlobUrl] = useState<string>("");

    const progressValue = selector.getUserDetailsSlice.userData
        .isProfileComplete
        ? 100
        : 60;
    const pathIsProfileDetails =
        urlLocation.pathname === `${Paths.PROFILE}/${Paths.PERSONAL_DETAILS}`;
    const data = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const userTabination = selector.getUserDetailsSlice.userTabination;

    // @ts-ignore
    useEffect(() => {
        if (userTabination) {
            setTabination(userTabination);
        }

        return () => dispatch(setUserTabination(""));
    }, []);

    useEffect(() => {
        if (data?.profileImageUrl) {
            setUserDpBlobUrl(data?.profileImageUrl);
        }
        if (data?.bannerImageUrl) {
            setUserBannerBlobUrl(data?.bannerImageUrl);
        }
    }, []);

    const handleChangeDp = async (e: any, type: string) => {
        e.preventDefault();
        const profileImage = e.target.files[0];
        const maxSize = 1048580;

        if (profileImage.size > maxSize) {
            openSnackbarFunction(dispatch, "Maximum file size is 1MB", "error");
            e.target.value = null;
            return;
        }
        const rawData = {
            profileImage,
            role: "player",
            playerId: data._id,
            uploadType: type,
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
            const response: any = await updateProfilePic(reqObject);
            if (response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Profile pic updated",
                    "success"
                );
                setUserDpBlobUrl(URL.createObjectURL(profileImage));
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error as string, "error");
        }
    };

    const handleChangeBanner = async (e: any, type: string) => {
        e.preventDefault();
        const bannerImage = e.target.files[0];
        const maxSize = 1048580;

        if (bannerImage.size > maxSize) {
            openSnackbarFunction(dispatch, "Maximum file size is 1MB", "error");
            e.target.value = null;
            return;
        }
        const rawData = {
            bannerImage,
            role: "player",
            playerId: data._id,
            uploadType: type,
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
            const response: any = await updateProfilePic(reqObject);
            if (response?.data?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Cover photo updated",
                    "success"
                );
                setUserBannerBlobUrl(URL.createObjectURL(bannerImage));
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error as string, "error");
        }
    };

    return (
        <ProfilePlayerDiv
            addPadding={pathIsProfileDetails}
            bannerUrl={userBannerBlobUrl}
        >
            <header>
                <div>
                    <img src={userDpBlobUrl || coachProfilePic} alt="player" />
                    <label
                        htmlFor="update-dp"
                        style={{ cursor: isLoading ? "default" : "pointer" }}
                    >
                        {isLoading && type === PROFILE ? (
                            <Loader minHeight="15px" color="inherit" />
                        ) : (
                            <TooltipCustom
                                title="Edit profile picture"
                                placement="top"
                                children={
                                    <img src={profileEditIcon} alt="edit" />
                                }
                            />
                        )}
                    </label>
                    <input
                        type="file"
                        id="update-dp"
                        accept="image/png, image/jpeg"
                        disabled={isLoading}
                        style={{ display: "none" }}
                        onChange={(e) => handleChangeDp(e, PROFILE)}
                    />
                </div>

                <div className="col-span-2">
                    <h1>
                        {data.fullName}
                        {data?.isProfileComplete && (
                            <TooltipCustom
                                title="Profile Completed"
                                placement="top"
                                children={<img src={verify} alt="verified" />}
                            />
                        )}
                    </h1>
                    <p>{data?.preferredSports[0].name} Player</p>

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
                            <div className="hidden md:block">
                                <label
                                    className="md:col-start-4 md:col-end-6 "
                                    htmlFor="update-banner"
                                    style={{
                                        cursor: isLoading
                                            ? "default"
                                            : "pointer",
                                    }}
                                >
                                    {isLoading && type === "banner" ? (
                                        <Loader
                                            minHeight="45px"
                                            color="inherit"
                                        />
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
                                <input
                                    type="file"
                                    id="update-banner"
                                    accept="image/png, image/jpeg"
                                    disabled={isLoading}
                                    style={{ display: "none" }}
                                    onChange={(e) =>
                                        handleChangeBanner(e, "banner")
                                    }
                                />
                            </div>
                        </ProfileProgressDiv>
                    )}

                    {pathIsProfileDetails && (
                        <CompleteProfileDiv>
                            <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                personal details
                            </NavLink>
                        </CompleteProfileDiv>
                    )}
                </div>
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
