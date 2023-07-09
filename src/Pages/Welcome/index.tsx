import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { WelcomeSection } from "./style";
import { SectionWrapper } from "../../Style/style";
import joinAsCoach from "../../Assets/joinAsCoach.svg";
import joinAsPlayer from "../../Assets/joinAsPlayer.svg";
import ButtonCustom from "../../Components/ButtonCustom";
import {
    storeUserType,
    storeIsUserRegistered,
} from "../../Redux/Slices/AuthSlice";
import Paths from "../../utils/Paths";
import UserRoles from "../../utils/UserRoles";
import { closeAlert } from "../../Redux/Slices/SnackbarSlice";
import { SPACE_BAR, openSnackbarFunction } from "../../global";

function Welcome() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [user, setUser] = useState<string>("");

    const playerStyle = {
        borderBottom: `1.5px solid ${
            user === UserRoles.PLAYER ? "black" : "transparent"
        }`,
    };
    const coachStyle = {
        borderBottom: `1.5px solid ${
            user === UserRoles.COACH ? "black" : "transparent"
        }`,
    };

    const handleIsRegistered = () => {
        dispatch(storeIsUserRegistered(true));
        navigate(Paths.AUTHENTICATION);
    };

    useEffect(() => {
        dispatch(storeIsUserRegistered(false));
    }, []);

    const handleContinue = () => {
        if (!user) {
            openSnackbarFunction(
                dispatch,
                "Please select your Role in order to continue!",
                "error"
            );
            return;
        }
        dispatch(storeUserType(user));
        dispatch(closeAlert(false));
        navigate(Paths.AUTHENTICATION);
    };

    return (
        <WelcomeSection>
            <header>
                <h2>Welcome to SportZentric</h2>
                <h3>Let's begin by signing you up!</h3>
            </header>
            <SectionWrapper>
                <section>
                    <div>
                        <button
                            style={playerStyle}
                            onClick={() => setUser(UserRoles.PLAYER)}
                        >
                            <img src={joinAsPlayer} alt="player" />
                            <span>Player</span>
                        </button>
                        <button
                            style={coachStyle}
                            onClick={() => setUser(UserRoles.COACH)}
                        >
                            <img src={joinAsCoach} alt="coach" />
                            <span>Professional</span>
                        </button>
                    </div>
                    <ButtonCustom
                        type="button"
                        name="continue"
                        padding="8px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                        onClick={handleContinue}
                    />
                </section>
                <p className="have_an_account pt-4 pb-10">
                    Already have an Account?
                    <span onClick={handleIsRegistered}>{SPACE_BAR}Login</span>
                </p>
            </SectionWrapper>
        </WelcomeSection>
    );
}

export default Welcome;
