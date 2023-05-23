import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container } from "@mui/material";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";

import Paths from "../../utils/Paths";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import searchMobo from "../../Assets/searchquery.svg";

function Navbar() {
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<boolean>(true);

    const isCoach = selector.authSlice.userType === "coach";
    const homePage = urlLocation.pathname === "/";
    const welcomePage = urlLocation.pathname === Paths.WELCOME;
    const registrationPage = urlLocation.pathname === Paths.REGISTRATION;
    const authenticationPage = urlLocation.pathname === Paths.AUTHENTICATION;

    const userAccessToken = selector.authSlice.userAccessToken;

    // NAVBAR SHADOW AND COLOR CHANGE
    useEffect(() => {
        const scrollHandler = () => {
            window.pageYOffset > 30 && !registrationPage
                ? setTop(false)
                : setTop(true);
        };
        window.addEventListener("scroll", scrollHandler);
        return () => window.removeEventListener("scroll", scrollHandler);
    }, [top, selector]);

    return (
        <NavbarMainHeader top={!top}>
            <Container>
                <nav>
                    <div>
                        <div className="burger-menu">
                            <div></div>
                            <div></div>
                            <div></div>
                        </div>
                        <img
                            alt="logo"
                            className="mr-1 md:mr-8"
                            onClick={() =>
                                isCoach
                                    ? navigate(
                                          Paths.PROFILE + "/" + Paths.BATCHES
                                      )
                                    : navigate("/")
                            }
                            src={mainLogo}
                        />
                        {!welcomePage &&
                        !registrationPage &&
                        !authenticationPage &&
                        !isCoach ? (
                            <>
                                <SearchBar top={top} />
                                <div className="hidden">
                                    <img src={location} alt="location" />
                                    <p>Delhi, India</p>
                                </div>
                            </>
                        ) : null}
                    </div>
                    {!welcomePage &&
                    !registrationPage &&
                    !authenticationPage ? (
                        <div className="flex md:inline-flex items-center gap-6 text-white">
                            <div>
                                {!userAccessToken ? (
                                    <>
                                        <Link
                                            className="hidden md:block"
                                            to={Paths.ABOUT_US}
                                        >
                                            About us
                                        </Link>
                                        <img
                                            className=" block md:hidden"
                                            src={searchMobo}
                                            alt="search"
                                        />
                                    </>
                                ) : homePage ? (
                                    <Link
                                        className="hidden md:block"
                                        to={Paths.ABOUT_US}
                                    >
                                        About us
                                    </Link>
                                ) : null}
                            </div>
                            {/* <div className="block md:hidden">
                                <img src={searchMobo} alt="" />
                            </div> */}
                            {userAccessToken ? (
                                <ProfileButton top={top} />
                            ) : (
                                <ButtonCustom
                                    type="button"
                                    name="get started"
                                    padding="10px 20px"
                                    disabled={false}
                                    applyWidth={false}
                                    fontSize="16px"
                                    onClick={() => navigate(Paths.WELCOME)}
                                />
                            )}
                        </div>
                    ) : null}
                </nav>
            </Container>
        </NavbarMainHeader>
    );
}

export default Navbar;
