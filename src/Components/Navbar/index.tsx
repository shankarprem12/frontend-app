import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container } from "@mui/material";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";

import Paths from "../../utils/Paths";
import UserRoles from "../../utils/UserRoles";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import searchMobo from "../../Assets/searchquery.svg";
import location_circle from "../../Assets/location_circle.svg";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";

function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<boolean>(true);

    const isCoach = selector.authSlice.userType === UserRoles.COACH;
    const homePage = urlLocation.pathname === "/";
    const welcomePage = urlLocation.pathname === Paths.WELCOME;
    const termsPage = urlLocation.pathname === Paths.TERMS_OF_SERVICES;
    const registrationPage = urlLocation.pathname === Paths.REGISTRATION;
    const authenticationPage = urlLocation.pathname === Paths.AUTHENTICATION;
    const privacyPolicyPage = urlLocation.pathname === Paths.PRIVACY_POLICY;
    const termsOfServicePage = urlLocation.pathname === Paths.TERMS_OF_SERVICES;

    const userAccessToken = selector.authSlice.userAccessToken;
    const userLocation =
        selector.getUserDetailsSlice.userLocation.formattedAddress;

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

    useEffect(() => {
        if (termsPage || privacyPolicyPage) {
            setTop(false);
        } else setTop(true);
    }, [termsPage, privacyPolicyPage]);

    return (
        <NavbarMainHeader top={!top}>
            <Container>
                <nav>
                    <div className="first-child-div">
                        {!welcomePage &&
                            !registrationPage &&
                            !authenticationPage && (
                                <div className="burger-menu">
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                </div>
                            )}
                        <img
                            alt="logo"
                            className="mr-1"
                            onClick={() =>
                                isCoach
                                    ? navigate(
                                          Paths.PROFILE + "/" + Paths.BATCHES
                                      )
                                    : navigate("/")
                            }
                            src={mainLogo}
                        />
                        {!isCoach &&
                        !welcomePage &&
                        !registrationPage &&
                        !authenticationPage &&
                        !termsOfServicePage &&
                        !privacyPolicyPage ? (
                            <>
                                <SearchBar top={top} />
                                <div
                                    className="hidden"
                                    onClick={() =>
                                        dispatch(setLocationModal(true))
                                    }
                                >
                                    <img src={location} alt="location" />
                                    <p>{userLocation || "Set Location"}</p>
                                    <img src={location_circle} alt="location" />
                                </div>
                            </>
                        ) : null}
                    </div>
                    {!welcomePage &&
                    !registrationPage &&
                    !authenticationPage &&
                    !termsOfServicePage &&
                    !privacyPolicyPage ? (
                        <div className="flex md:inline-flex items-center gap-6 text-white last-child-div">
                            <div>
                                {!userAccessToken || homePage ? (
                                    <Link
                                        className="hidden md:block"
                                        to={Paths.ABOUT_US}
                                    >
                                        About us
                                    </Link>
                                ) : null}
                                <div className="block md:hidden">
                                    <img src={searchMobo} alt="search_icon" />
                                </div>
                            </div>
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
                    ) : (
                        <p id="effective-date-para">
                            {termsOfServicePage ? (
                                <>
                                    <span id="effective-date">
                                        Effective Date:
                                    </span>{" "}
                                    December 15, 2020
                                </>
                            ) : privacyPolicyPage ? (
                                <>
                                    <span id="effective-date">
                                        Effective Date:
                                    </span>{" "}
                                    July 7, 2021
                                </>
                            ) : null}
                        </p>
                    )}
                </nav>
            </Container>
        </NavbarMainHeader>
    );
}

export default Navbar;
