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
import Loader from "../../Components/Loader";

const sportsArray = [
    { name: "athletics", img: athletics, _id: "643f87f4e855a2cda02fcf34" },
    { name: "badminton", img: badminton, _id: "643f87f4e855a2cda02fcf35" },
    { name: "basketBall", img: basketball, _id: "643f87f4e855a2cda02fcf36" },
    { name: "boxing", img: boxing, _id: "643f87f4e855a2cda02fcf37" },
    { name: "chess", img: chess, _id: "643f87f4e855a2cda02fcf38" },
    { name: "cricket", img: cricket, _id: "643f87f4e855a2cda02fcf39" },
    { name: "football", img: football, _id: "643f87f4e855a2cda02fcf3a" },
    { name: "hockey", img: hockey, _id: "6464a21a5dfcc95238ec746e" },
    { name: "skating", img: skating, _id: "643f87f4e855a2cda02fcf3b" },
    { name: "swimming", img: swimming, _id: "643f87f4e855a2cda02fcf3c" },
    { name: "taekwondo", img: taekwondo, _id: "643f87f4e855a2cda02fcf3d" },
    { name: "wrestling", img: wrestling, _id: "643f87f4e855a2cda02fcf3e" },
];

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;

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
                    {!allSports.length ? (
                        <Loader minHeight="35vh" width="85vw" />
                    ) : (
                        allSports?.map(({ name, _id }: any) => (
                            <article
                                key={name}
                                onClick={() =>
                                    navigate(
                                        `${Paths.SPORTS_COACHES}?sports=${_id}`
                                    )
                                }
                            >
                                <header>
                                    <img
                                        src={
                                            name === "Athletics"
                                                ? athletics
                                                : name === "Badminton"
                                                ? badminton
                                                : name === "Basketball"
                                                ? basketball
                                                : name === "Boxing"
                                                ? boxing
                                                : name === "Chess"
                                                ? chess
                                                : name === "Cricket"
                                                ? cricket
                                                : name === "Football"
                                                ? football
                                                : name === "Hockey"
                                                ? hockey
                                                : name === "Skating"
                                                ? skating
                                                : name === "Swimming"
                                                ? swimming
                                                : name === "Taekwondo"
                                                ? taekwondo
                                                : name === "Wrestling"
                                                ? wrestling
                                                : ""
                                        }
                                        alt={name}
                                    />
                                </header>
                                <footer>
                                    <span>{name}</span>
                                    <img src={sportsArrow} alt="arrow" />
                                </footer>
                            </article>
                        ))
                    )}
                </Container>
            </section>
        </HomeSection>
    );
}

export default Home;
