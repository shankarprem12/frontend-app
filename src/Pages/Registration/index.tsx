import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from "../..";
import RegisterCoach from "../Coach/RegisterCoach";
import RegisterPlayer from "../Player/RegisterPlayer";
import { FormSubmitArgumentsInterface } from "./Registration";
import {
    storeAuthToken,
    storeIsFormFilled,
} from "../../Redux/Slices/AuthSlice";
import { openAlert } from "../../Redux/Slices/SnackbarSlice";
import { setUserAuthDetailsInLocalStorage } from "../../global";

function Registration() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const userType = selector.authSlice.userType;

    const userFormSubmit = async ({
        role,
        token,
        reset,
        userLogin,
        defaultValues,
    }: FormSubmitArgumentsInterface) => {
        const reqObject = {
            url: "auth",
            body: {
                firebaseToken: token,
                role: role,
                isSignup: true,
            },
        };
        try {
            const response: any = await userLogin(reqObject).unwrap();
            if (response.data.accessToken) {
                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                dispatch(storeAuthToken(response.data.accessToken));
                dispatch(storeIsFormFilled(true));
                dispatch(
                    openAlert({
                        message: "Signup successful",
                        severity: "success",
                    })
                );
                reset(defaultValues);
                navigate("/profile", { replace: true });
            }
        } catch (error: any) {
            console.log(error);
            if (error.status === 401) {
                dispatch(
                    openAlert({
                        message: String(error.data.message).concat(
                            ", Please try logging in"
                        ),
                        severity: "error",
                    })
                );
                return;
            }
            dispatch(
                openAlert({
                    message: String(error.error),
                    severity: "error",
                })
            );
        }
    };

    return (
        <>
            {userType === "player" ? (
                <RegisterPlayer userFormSubmit={userFormSubmit} />
            ) : (
                <RegisterCoach userFormSubmit={userFormSubmit} />
            )}
        </>
    );
}

export default Registration;
