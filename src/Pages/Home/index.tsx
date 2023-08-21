import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Container, Typography } from "@mui/material";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
import Footer from "../../Components/Footer";
import { logoutAction } from "../../Redux/Slices/AuthSlice";

// import line from "../../Assets/line.svg";
import yoga from "../../Assets/SportsCategory/yoga.svg";
import downArrowHome from "../../Assets/downArrowHome.svg";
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
// import homeSmallArrow from "../../Assets/homeSmallArrow.svg";

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<number>(0);
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;
    const isError = selector.getUserDetailsSlice.isErrorFetchingSports;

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

    const getImageSources = (name: string) => {
        if (name === "Athletics") {
            return athletics;
        } else if (name === "Badminton") {
            return badminton;
        } else if (name === "Basket Ball") {
            return basketball;
        } else if (name === "Boxing") {
            return boxing;
        } else if (name === "Chess") {
            return chess;
        } else if (name === "Cricket") {
            return cricket;
        } else if (name === "Football") {
            return football;
        } else if (name === "Hockey") {
            return hockey;
        } else if (name === "Skating") {
            return skating;
        } else if (name === "Swimming") {
            return swimming;
        } else if (name === "Taekwondo") {
            return taekwondo;
        } else if (name === "Wrestling") {
            return wrestling;
        } else if (name === "Yoga") {
            return yoga;
        } else {
            return "";
        }
    };

    return (
        <HomeSection value={top >= 86}>
            <header>
                <div id="banner-image-div" />
            </header>

            {/* <div id="discover-links-container">
                <Container>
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
                </Container>
            </div> */}

            <Typography
                component="h1"
                sx={{
                    width: "100%",
                    background: "var(--color-discover-links)",
                    color: "white",
                    zIndex: 15,
                    position: "sticky",
                    top: "16rem",
                    padding: "0.7rem",
                    textAlign: "center",
                    fontStyle: "italic",

                    "@media(max-width:465px)": {
                        top: "12.6rem",
                        fontSize: "12px",
                    },
                }}
            >
                Omni platform for 360⁰ sports centric development for
                professionals & sports enthusiasts
            </Typography>

            {isError ? (
                <Typography
                    sx={{
                        margin: "1.5rem",
                        fontSize: "1.2rem",
                        fontWeight: "var(--font500)",
                    }}
                >
                    Something went wrong !
                </Typography>
            ) : (
                <section>
                    {allSports.length ? (
                        <div>
                            <h2>
                                Choose Your <span>Sport</span>
                            </h2>{" "}
                            <img src={downArrowHome} alt="choose-sport" />
                        </div>
                    ) : null}

                    <Container>
                        {!allSports.length ? (
                            <Loader minHeight="35vh" width="85vw" />
                        ) : (
                            allSports?.map(({ name, _id }: any) => {
                                return (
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
                                                style={{
                                                    width:
                                                        name === "Yoga"
                                                            ? "35%"
                                                            : "70%",
                                                }}
                                                src={getImageSources(name)}
                                                alt={name}
                                            />
                                        </header>
                                        <footer>
                                            <span>{name}</span>
                                            <img
                                                src={sportsArrow}
                                                alt="arrow"
                                            />
                                        </footer>
                                    </article>
                                );
                            })
                        )}
                    </Container>
                </section>
            )}

            <Footer />
        </HomeSection>
    );
}

export default Home;
