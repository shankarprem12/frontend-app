import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from "../..";
import RegisterCoach from "../Coach/RegisterCoach";
import RegisterPlayer from "../Player/RegisterPlayer";
import { FormSubmitArgumentsInterface } from "./Registration";
import { storeUserAccessToken } from "../../Redux/Slices/AuthSlice";
import {
    openSnackbarFunction,
    setUserAuthDetailsInLocalStorage,
} from "../../global";
import Paths from "../../utils/Paths";

function Registration() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const isCoach = selector.authSlice.userType === "coach";

    const userFormSubmit = async ({
        role,
        reset,
        defaultValues,
        userSignUpAndLogin,
    }: FormSubmitArgumentsInterface) => {
        const reqObject = {
            url: "auth",
            body: {
                firebaseToken: selector.authSlice.userFirebaseToken,
                role: role,
                isSignup: true,
            },
        };
        try {
            const response: any = await userSignUpAndLogin(reqObject).unwrap();
            if (response.data.accessToken) {
                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                dispatch(storeUserAccessToken(response.data.accessToken));
                // console.log(response.data.accessToken);                
                openSnackbarFunction(dispatch, "Signup successful", "success");
                reset(defaultValues);
                navigate("/", { replace: true });
            }
        } catch (error: any) {
            console.log(error);
            if (error.status === 401) {
                openSnackbarFunction(
                    dispatch,
                    String(error.data.message).concat(
                        ", Please try logging in"
                    ),
                    "error"
                );
                navigate(Paths.WELCOME);
            } else if (error.status === 422) {
                openSnackbarFunction(
                    dispatch,
                    String(error.data.message).concat(
                        ", Please provide valid credentials"
                    ),
                    "error"
                );
            } else {
                openSnackbarFunction(dispatch, String(error.error), "error");
            }
        }
    };

    return (
        <>
            {isCoach ? (
                <RegisterCoach userFormSubmit={userFormSubmit} />
            ) : (
                <RegisterPlayer userFormSubmit={userFormSubmit} />
            )}
        </>
    );
}

export default Registration;
