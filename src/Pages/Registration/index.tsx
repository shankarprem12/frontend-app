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
import { useRegisterPlayerMutation } from "../../Redux/Api/api";
import Loader from "../../Components/Loader";

function Registration() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [registerPlayer, { isLoading }] = useRegisterPlayerMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const isCoach = selector.authSlice.userType === "coach";

    const userFormSubmit = async ({
        role,
        reset,
        bodyData,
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
                if (role === "player") {
                    const registerFormData = {
                        url: "players/register",
                        body: bodyData,
                        headers: {
                            Authorization: `Bearer ${response.data.accessToken}`,
                        },
                    };
                    const registerResponse: any = await registerPlayer(
                        registerFormData
                    ).unwrap();
                    if (!registerResponse.success) {
                        openSnackbarFunction(
                            dispatch,
                            "Something went wrong !",
                            "error"
                        );
                        return;
                    }
                } else if (role === "coach") {
                    // PENDING
                }

                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                dispatch(storeUserAccessToken(response.data.accessToken));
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
            {isLoading ? (
                <Loader />
            ) : isCoach ? (
                <RegisterCoach userFormSubmit={userFormSubmit} />
            ) : (
                <RegisterPlayer userFormSubmit={userFormSubmit} />
            )}
        </>
    );
}

export default Registration;
