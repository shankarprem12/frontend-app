import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { SPACE_BAR } from "../../global";
import { WelcomeSection } from "./style";
import { SectionWrapper } from "../../Style/style";
import joinAsCoach from "../../Assets/joinAsCoach.png";
import joinAsPlayer from "../../Assets/joinAsPlayer.png";
import ButtonCustom from "../../Components/ButtonCustom";
import { closeAlert, openAlert } from "../../Redux/Slices/SnackbarSlice";
import {
    storeUserRegistered,
    storeUserType,
} from "../../Redux/Slices/AuthSlice";

function Welcome() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [user, setUser] = useState<string>("");

    const playerStyle = {
        borderBottom: `1.5px solid ${
            user === "player" ? "black" : "transparent"
        }`,
    };
    const coachStyle = {
        borderBottom: `1.5px solid ${
            user === "coach" ? "black" : "transparent"
        }`,
    };

    const handleIsRegistered = () => {
        dispatch(storeUserRegistered(true));
        navigate("/authentication");
    };

    const handleContinue = () => {
        dispatch(storeUserType(user));
        if (!user) {
            dispatch(
                openAlert({
                    message: "Please select your choice before continue!",
                    severity: "error",
                })
            );
            return;
        }
        dispatch(closeAlert(false));
        navigate("/authentication", { replace: true });
    };

    return (
        <WelcomeSection>
            <header>
                <h2>Welcome to Sportzentric</h2>
                <h3>Let's begin by signing you up!</h3>
            </header>
            <SectionWrapper>
                <section>
                    <div>
                        <button
                            style={playerStyle}
                            onClick={() => setUser("player")}
                        >
                            <img src={joinAsPlayer} alt="player" />
                            <span>Player</span>
                        </button>
                        <button
                            style={coachStyle}
                            onClick={() => setUser("coach")}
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
                <p className="have_an_account">
                    Already have an Account?
                    <span onClick={handleIsRegistered}>{SPACE_BAR}Login</span>
                </p>
            </SectionWrapper>
        </WelcomeSection>
    );
}

export default Welcome;
