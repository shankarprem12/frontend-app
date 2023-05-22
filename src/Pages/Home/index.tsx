import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Container } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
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
import Urls from "../../utils/Urls";
import { useGetUserDetailsQuery } from "../../Redux/Api/api";

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const isPlayer = selector.authSlice.userType === "player";
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;

    useEffect(() => {
        scrollToTop();
        if (!userAccessToken) {
            localStorage.removeItem("userAuthDetails");
            dispatch(logoutAction(""));
        }
    }, []);

    if (userAccessToken && isPlayer) {
        const getUserDataReqObj = {
            url: Urls.GET_PLAYER_DETAILS,
            headers: {
                Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
            },
        };
        useGetUserDetailsQuery(getUserDataReqObj);
    }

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
