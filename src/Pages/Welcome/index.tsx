import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { WelcomeSection } from "./style";
import { SectionWrapper } from "../../Style/style";
import joinAsCoach from "../../Assets/joinAsCoach.png";
import joinAsPlayer from "../../Assets/joinAsPlayer.png";
import ButtonCustom from "../../Components/ButtonCustom";
import { storeUserType } from "../../Redux/Slices/AuthSlice";
import { openAlert } from "../../Redux/Slices/SnackbarSlice";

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
            </SectionWrapper>
        </WelcomeSection>
    );
}

export default Welcome;
