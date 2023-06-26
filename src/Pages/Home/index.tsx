import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Container } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
import { logoutAction } from "../../Redux/Slices/AuthSlice";

import line from "../../Assets/line.svg";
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

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<number>(0);
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;

    useEffect(() => {
        scrollToTop();
        if (!userAccessToken) {
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
        }
    }, []);

    useEffect(() => {
        const scrollHandler = () => {
            setTop(window.scrollY);
        };
        window.addEventListener("scroll", scrollHandler);
        return () => window.removeEventListener("scroll", scrollHandler);
    }, [top]);

    return (
        <HomeSection value={top >= 86}>
            <header>
                <div id="banner-image-div" />
            </header>
            <div id="discover-links-container">
                <div>
                    <a href="#">
                        Discover Academies
                        <img src={homeSmallArrow} alt="arrow" />
                    </a>
                    <img src={line} alt="line" />
                    <a href="#">
                        Book your Coach
                        <img src={homeSmallArrow} alt="arrow" />
                    </a>
                    <img src={line} alt="line" />
                    <a href="#">
                        Create a batch
                        <img src={homeSmallArrow} alt="arrow" />
                    </a>
                </div>
            </div>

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
                                                : name === "Basket Ball"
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
