import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Container, Paper, Typography } from "@mui/material";

import Paths from "../../utils/Paths";
import { HomeSection } from "./style";
import { SelectorInterface } from "../..";
import { scrollToTop } from "../../global";
import Loader from "../../Components/Loader";
import mainLogo from "../../Assets/mainLogo.webp";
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
    const isError = selector.getUserDetailsSlice.isErrorFetchingSports;

    useEffect(() => {
        // scrollToTop();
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
        } else {
            return "";
        }
    };

    return (
        <HomeSection value={top >= 86}>
            <header>
                <div id="banner-image-div" />
            </header>

            <div id="discover-links-container">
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
            </div>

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
                                            src={getImageSources(name)}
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
            )}

            <Container
                sx={{
                    padding: "4rem 2rem 2rem",

                    img: {
                        width: "3rem",
                    },

                    // "@media(max-width:465px)": {
                    //     padding: "2rem",
                    // },
                }}
                component="footer"
            >
                <Paper
                    elevation={3}
                    sx={{
                        height: "11rem",
                        width: "100%",
                        padding: "2rem",
                        display: "grid",
                        gridTemplateColumns: "1.5fr repeat(5, 1fr)",

                        // MAIN LOGO CONTAINER
                        "div:first-child": {
                            width: "50%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",

                            ":hover": {
                                span: {
                                    textDecoration: "underline",
                                },
                            },

                            span: {
                                fontWeight: "var(--font500)",
                            },
                        },

                        "div:not(:first-child)": {
                            h2: {
                                color: "var(--color-footer-heading)",
                            },
                        },
                    }}
                >
                    <div onClick={() => scrollToTop()}>
                        <img src={mainLogo} alt="sportZentric-logo" />
                        <span>SportZentric</span>
                    </div>

                    <div>
                        <h2>About us</h2>
                        <a href="#">Who We Are</a>
                        <a href="#">Value Proposition</a>
                    </div>

                    <div>
                        <h2>Our services</h2>
                        <a href="#">Hire a Coach</a>
                        <a href="#">Lorem Ipsum</a>
                    </div>

                    <div>
                        <h2>Legal</h2>
                        <a href="#">Terms of Service</a>
                        <a href="#">Privacy Policy</a>
                    </div>

                    <div>
                        <h2>Support</h2>
                        <a href="#">Contact</a>
                        <a href="#">Lorem Ipsum</a>
                    </div>

                    <div>
                        <h2>Follow us</h2>
                        <a href="#">Youtube</a>
                        <a href="#">Facebook</a>
                        <a href="#">Instagram</a>
                    </div>
                </Paper>
            </Container>
        </HomeSection>
    );
}

export default Home;
