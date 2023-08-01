import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Box, Modal, Button, Typography } from "@mui/material";

import Loader from "../Loader";
import Urls from "../../utils/Urls";
import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import close from "../../Assets/close.svg";
import UserRoles from "../../utils/UserRoles";
import { openSnackbarFunction } from "../../global";
import { CloseImage, LogoutButton, customStyle } from "./style";

import { useUserLogOutMutation } from "../../Redux/Api/api";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import { setShowModal } from "../../Redux/Slices/ModalSlice";
import { emptyUserData } from "../../Redux/Slices/GetUserDetails";

export default function LogoutModal() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const showModal = selector.modalSlice.showModal;
    const isRefreshRefetching = selector.authSlice.isRefreshRefetching;
    const isUserAdmin = selector.authSlice.userType === UserRoles.ADMIN;

    const [userLogOut] = useUserLogOutMutation();
    const userAccessToken = selector.authSlice.userAccessToken;
    const [loading, setLoading] = useState<boolean>(false);
    const [willLogout, setWillLogout] = useState<boolean>(false);

    const handleLogout = async () => {
        setLoading(true);
        const reqObject = {
            url: isUserAdmin
                ? `${Urls.ADMIN_URL}/${Urls.USER_LOGOUT}`
                : Urls.USER_LOGOUT,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
        };

        setTimeout(() => {
            setLoading(false);
        }, 2000);

        try {
            const response: any = await userLogOut(reqObject).unwrap();
            if (!response.success && response.status != 200) return;
            openSnackbarFunction(dispatch, "Logout successful", "success");
            setLoading(false);
            setWillLogout(false);
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
            dispatch(setShowModal(false));
            dispatch(emptyUserData({}));
            if (isUserAdmin) {
                navigate(Paths.ADMIN);
            } else {
                navigate("/");
            }
        } catch (error: any) {
            console.log(error);
            if (
                error?.status === 401 &&
                error?.data?.message === "jwt expired"
            ) {
                setWillLogout(true);
            } else {
                openSnackbarFunction(
                    dispatch,
                    String(error?.data?.message),
                    "error"
                );
                setWillLogout(false);
            }
            setLoading(false);
        }
    };

    useEffect(() => {
        /* VALUE OF isRefreshRefetching IS 'FALSE || NULL' IN REDUX.
           USING '!isRefreshRefetching' WILL ALWAYS RETURNS 'true' IN BOTH THE CONDITIONS.
           'FALSE' & 'NULL' BOTH VALUES ARE USED DIFFERANTLY */
        if (willLogout && isRefreshRefetching === false) handleLogout();
    }, [isRefreshRefetching]);

    return (
        <div>
            <Modal
                open={showModal}
                onClose={() => dispatch(setShowModal(false))}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={customStyle}>
                    <CloseImage
                        src={close}
                        alt="close"
                        onClick={() => dispatch(setShowModal(false))}
                    />
                    <Typography
                        id="modal-modal-title"
                        variant="h6"
                        component="h2"
                        sx={{
                            mb: "1.5rem",
                            fontFamily: isUserAdmin
                                ? "var(--admin-font) !important"
                                : "var(--font-poppins)",
                            fontSize: "1.2rem",
                        }}
                    >
                        Are you sure you want to logout?
                    </Typography>

                    {isUserAdmin ? (
                        <Button
                            disabled={loading || isRefreshRefetching}
                            onClick={() => {
                                setWillLogout(true);
                                handleLogout();
                            }}
                            variant="contained"
                            disableElevation
                            sx={{
                                borderRadius: "10px",
                                textTransform: "capitalize",
                                width: "120px",
                                height: "40px",
                                fontFamily: "var(--admin-font) !important",

                                ".MuiCircularProgress-indeterminate": {
                                    width: "1.4rem !important",
                                    height: "1.4rem !important",
                                },
                            }}
                        >
                            {loading || isRefreshRefetching ? (
                                <Loader color="inherit" minHeight="20px" />
                            ) : (
                                "Continue"
                            )}
                        </Button>
                    ) : (
                        <LogoutButton
                            onClick={() => {
                                setWillLogout(true);
                                handleLogout();
                            }}
                            disabled={loading || isRefreshRefetching}
                        >
                            {loading || isRefreshRefetching ? (
                                <Loader color="inherit" minHeight="20px" />
                            ) : (
                                "Continue"
                            )}
                        </LogoutButton>
                    )}
                </Box>
            </Modal>
        </div>
    );
}
