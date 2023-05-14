import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import {
    useRegisterPlayerMutation,
    useUserSignUpAndLoginMutation,
} from "../../Redux/Api/api";
import {
    logoutAction,
    storeUserAccessToken,
} from "../../Redux/Slices/AuthSlice";
import {
    openSnackbarFunction,
    setUserAuthDetailsInLocalStorage,
} from "../../global";
import Urls from "../../utils/Urls";
import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import Loader from "../../Components/Loader";
import RegisterCoach from "../Coach/RegisterCoach";
import RegisterPlayer from "../Player/RegisterPlayer";
import { FormSubmitArgumentsInterface } from "./Registration";

function Registration() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [registerPlayer, { isLoading }] = useRegisterPlayerMutation();
    const [userSignUpAndLogin] = useUserSignUpAndLoginMutation();
    const selector = useSelector((store: SelectorInterface) => store);

    const isCoach = selector.authSlice.userType === "coach";

    const userFormSubmit = async ({
        role,
        bodyData,
        setLoading,
    }: FormSubmitArgumentsInterface) => {
        setLoading(true);
        const reqObject = {
            url: Urls.AUTH,
            body: {
                firebaseToken: selector.authSlice.userFirebaseToken,
                role: role,
                isSignup: true,
            },
        };
        try {
            const response: any = await userSignUpAndLogin(reqObject).unwrap();
            if (response.data.accessToken) {
                const registerFormData = {
                    url:
                        role === "player"
                            ? Urls.REGISTER_PLAYER
                            : Urls.REGISTER_COACH,
                    body: bodyData,
                    headers: {
                        Authorization: `Bearer ${response.data.accessToken}`,
                    },
                };
                const registerResponse: any = await registerPlayer(
                    registerFormData
                ).unwrap();
                if (!registerResponse.success) return;

                setUserAuthDetailsInLocalStorage(
                    "userRefreshToken",
                    response.data.refreshToken
                );
                dispatch(storeUserAccessToken(response.data.accessToken));
                openSnackbarFunction(dispatch, "Signup successful", "success");
                setLoading(false);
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
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
            navigate(Paths.WELCOME);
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
