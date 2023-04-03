import ButtonCustom from "../../Components/ButtonCustom";
import { SectionWrapper } from "../../Style/style";
// IMAGES
import joinAsPlayer from "../../Assets/joinAsPlayer.png";
import joinAsCoach from "../../Assets/joinAsCoach.png";
import { WelcomeSection } from "./style";

function Welcome() {
    return (
        <WelcomeSection>
            <header>
                <h2>Welcome to Sportzentric</h2>
                <h3>Let's begin by signing you up!</h3>
            </header>
            <SectionWrapper>
                <section>
                    <div>
                        <button>
                            <img src={joinAsPlayer} alt="player" />
                            <span>Join as a Player</span>
                        </button>
                        <button>
                            <img src={joinAsCoach} alt="player" />
                            <span>Join as a Professional</span>
                        </button>
                    </div>
                    <ButtonCustom
                        type="button"
                        name="continue"
                        padding="8px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                    />
                </section>
            </SectionWrapper>
        </WelcomeSection>
    );
}

export default Welcome;
