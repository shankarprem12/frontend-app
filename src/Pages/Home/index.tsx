import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Container } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { scrollToTop } from "../../global";
import { SelectorInterface } from "../..";
import { logoutAction } from "../../Redux/Slices/AuthSlice";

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
import homeSmallArrow from "../../Assets/homeSmallArrow.svg";

const sportsArray = [
    { name: "athletics", img: athletics },
    { name: "badminton", img: badminton },
    { name: "basketBall", img: basketball },
    { name: "boxing", img: boxing },
    { name: "chess", img: chess },
    { name: "cricket", img: cricket },
    { name: "football", img: football },
    { name: "hockey", img: hockey },
    { name: "skating", img: skating },
    { name: "swimming", img: swimming },
    { name: "taekwondo", img: taekwondo },
    { name: "wrestling", img: wrestling },
];

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;

    useEffect(() => {
        scrollToTop();
        if (!userAccessToken) {
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
        }
    }, []);

    return (
        <HomeSection>
            <header>
                <p>
                    Looking to hire a coach?
                    <a href="#all-sports-home">
                        <img src={homeSmallArrow} alt="arrow" />
                    </a>
                </p>
            </header>
            <section id="all-sports-home">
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
