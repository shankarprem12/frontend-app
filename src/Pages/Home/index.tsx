import { useEffect } from "react";
import { useNavigate } from "react-router";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { scrollToTop } from "../../global";
import { Container } from "../../Style/style";

import chess from "../../Assets/SportsCategory/chess.svg";
import hockey from "../../Assets/SportsCategory/hockey.svg";
import boxing from "../../Assets/SportsCategory/boxing.svg";
import skating from "../../Assets/SportsCategory/skating.svg";
import cricket from "../../Assets/SportsCategory/cricket.svg";
import swimming from "../../Assets/SportsCategory/swimming.svg";
import football from "../../Assets/SportsCategory/football.svg";
import athletics from "../../Assets/SportsCategory/athletics.svg";
import wrestling from "../../Assets/SportsCategory/wrestling.svg";
import badminton from "../../Assets/SportsCategory/badminton.svg";
import taekwondo from "../../Assets/SportsCategory/taekwondo.svg";
import basketball from "../../Assets/SportsCategory/basketball.svg";
import sportsArrow from "../../Assets/SportsCategory/sportsArrow.svg";

const sportsArray = [
    { name: "basketBall", img: basketball },
    { name: "football", img: football },
    { name: "boxing", img: boxing },
    { name: "cricket", img: cricket },
    { name: "athletics", img: athletics },
    { name: "badminton", img: badminton },
    { name: "chess", img: chess },
    { name: "skating", img: skating },
    { name: "swimming", img: swimming },
    { name: "taekwondo", img: taekwondo },
    { name: "wrestling", img: wrestling },
    { name: "hockey", img: hockey },
];

function Home() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const navigate = useNavigate();

    return (
        <HomeSection>
            <header>
                <Container>
                    <h1>sportzentric</h1>
                    <p>make your mark</p>
                    <p>
                        360 &deg; sports centric development, a marketplace for
                        all your sport needs
                    </p>
                </Container>
            </header>
            <section>
                <Container>
                    {sportsArray.map(({ name, img }) => (
                        <article
                            key={name}
                            onClick={() =>
                                navigate(
                                    `${Paths.SPORTS_COACHES}?sports=${name}`
                                )
                            }
                        >
                            <header>
                                <img src={img} alt={name} />
                            </header>
                            <footer>
                                <span>{name}</span>
                                <img src={sportsArrow} alt="arrow" />
                            </footer>
                        </article>
                    ))}
                </Container>
            </section>
        </HomeSection>
    );
}

export default Home;
