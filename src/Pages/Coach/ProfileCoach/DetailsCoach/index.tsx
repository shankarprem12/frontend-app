import { Suspense, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";

import {
    CompleteProfileDiv,
    ProfileCoachDiv,
    ProfileProgressDiv,
} from "./style";
import Urls from "../../../../utils/Urls";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import Loader from "../../../../Components/Loader";
import UserRoles from "../../../../utils/UserRoles";
import TooltipCustom from "../../../../Components/Tooltip";
import ButtonCustom from "../../../../Components/ButtonCustom";

import verify from "../../../../Assets/verify.svg";
import coachProfilePic from "../../../../Assets/coachProfilePic.svg";
import profileEditIcon from "../../../../Assets/profileEditIcon.svg";
import {
    BANNER,
    PROFILE,
    ACCEPT_IMAGE_TYPE,
    openSnackbarFunction,
    convertObjectToFormData,
} from "../../../../global";
import { useUpdateProfilePicMutation } from "../../../../Redux/Api/api";

function DetailsCoach() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [updateProfilePic, { isLoading }] = useUpdateProfilePicMutation();
    const [userDpBlobUrl, setUserDpBlobUrl] = useState<string>("");
    const [userBannerBlobUrl, setUserBannerBlobUrl] = useState<string>("");
    const [type, setType] = useState<string>("");

    const data = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const pathIsProfile = urlLocation.pathname === Paths.PROFILE;

    const isEditingPage =
        urlLocation.pathname === `${Paths.PROFILE}/${Paths.PERSONAL_DETAILS}` ||
        urlLocation.pathname === `${Paths.PROFILE}/${Paths.KYC_DETAILS}`;

    const getProgressValue =(value:any)=>{
        if(value.getUserDetailsSlice.userData.isProfileComplete){
            return 100;
        }
        else if(data?.trainingLocations.length && data?.academicCertificateUrls.length){
            return 60
        }
        else {
           return 40;
        }
    }

    const progressValue = getProgressValue(selector);
    // const progressValue = selector.getUserDetailsSlice.userData
    //     .isProfileComplete
    //     ? 100
    //     : data?.trainingLocations.length && data?.academicCertificateUrls.length
    //     ? 60
    //     : 40;

    useEffect(() => {
        if (data?.profileImageUrl) {
            setUserDpBlobUrl(data?.profileImageUrl);
        }
        if (data?.bannerImageUrl) {
            setUserBannerBlobUrl(data?.bannerImageUrl);
        }
    }, []);

    const handleChangeProfileImages = async (
        e: any,
        type: string,
        msg: string
    ) => {
        e.preventDefault();
        const image = e.target.files[0];
        const maxSize = 1048580;

        if (image.size > maxSize) {
            openSnackbarFunction(dispatch, "Maximum file size is 1MB", "error");
            e.target.value = null;
            return;
        }

        const rawData = {
            role: UserRoles.COACH,
            coachId: data._id,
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
            const response: any = await updateProfilePic(reqObject);
            if (response?.data?.success) {
                type === PROFILE
                    ? setUserDpBlobUrl(URL.createObjectURL(image))
                    : setUserBannerBlobUrl(URL.createObjectURL(image));
                openSnackbarFunction(dispatch, msg, "success");
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error as string, "error");
        }
    };

    return (
        <ProfileCoachDiv
            addPadding={pathIsProfile}
            bannerUrl={userBannerBlobUrl}
        >
            <header>
                <div>
                    <img src={userDpBlobUrl || coachProfilePic} alt="coach" />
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
                                        <img src={profileEditIcon} alt="edit" />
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
                        {data?.fullName}
                        {data?.isProfileComplete && (
                            <TooltipCustom
                                title="Profile Completed"
                                placement="top"
                                children={<img src={verify} alt="verified" />}
                            />
                        )}
                    </h1>
                    <p>{data?.sportsExperties[0]?.name} Coach</p>

                    {pathIsProfile && (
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

                    <div className="block">
                        {isEditingPage && (
                            <label                           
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
                    </div>

                    {!pathIsProfile && (
                        <CompleteProfileDiv>
                            <NavLink replace to={Paths.PERSONAL_DETAILS}>
                                personal details
                            </NavLink>
                            <NavLink replace to={Paths.KYC_DETAILS}>
                                KYC details
                            </NavLink>
                        </CompleteProfileDiv>
                    )}
                </div>
            </header>

            <Suspense fallback={<Loader minHeight="45vh" />}>
                <Outlet />
            </Suspense>
        </ProfileCoachDiv>
    );
}

export default DetailsCoach;
