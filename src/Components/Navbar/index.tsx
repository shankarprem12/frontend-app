import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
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
import sidebarProfile from "../../Assets/profile-space.png";
import location_circle from "../../Assets/location_circle.svg";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";
import { ClickAwayListener } from "@material-ui/core";

function Navbar() {
    const [sidebar, setSidebar] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<boolean>(true);
    const [mobileSearch, setMobileSearch] = useState<boolean>(false);
    const sidebarRef = useRef<any>(null);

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
            window.scrollY > 30 && !registrationPage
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

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target)
            ) {
                setSidebar(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleClickAway = (e: any) => {
        if (e.target.id === "search-input-id") {
            return;
        }
        setMobileSearch(false);
    };

    return (
        <NavbarMainHeader top={!top}>
            <ClickAwayListener onClickAway={handleClickAway}>
            <Container>
                <nav>
                    <div className="first-child-div">
                        {!welcomePage &&
                            !registrationPage &&
                            !authenticationPage && (
                                <div
                                    onClick={() => setSidebar(true)}
                                    className="burger-menu"
                                >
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
                            <div>  
                            <div className="navSearchBar">

                            <SearchBar
                                top={top}
                                mobileSearch={mobileSearch}
                                />
                                </div>

                            {!mobileSearch && <div
                            className="navLocation hidden"
                                // className="hidden"
                                // className="location-child"
                                onClick={() =>
                                    dispatch(setLocationModal(true))
                                }
                            >
                                <img src={location} alt="location" />
                                <p>{userLocation || "Set Location"}</p>
                                <img src={location_circle} alt="location" />
                            </div>}
                        </div>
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
                                {!mobileSearch && (
                                        <img
                                            src={searchMobo}
                                            alt="search_icon"
                                           
                                            onClick={() =>
                                                setMobileSearch(true)
                                            }
                                        />
                                    )}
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
                {/* side menu  */}
                <div
                    ref={sidebarRef}
                    className={`side-bar ${
                        sidebar
                            ? "left-0 transition-all"
                            : "left-[-18rem] transition-all"
                    }`}
                >
                    <div className="container">
                        <div className="top-section">
                            <span onClick={() => setSidebar(false)}>X</span>
                        </div>
                        <div className="profile-section">
                            <div className="profile-capsule">
                                <div>
                                    <img src={sidebarProfile} alt="" />
                                </div>
                                <div className="profile-text">
                                    <p>Rahul Sharma</p>
                                    <span>9958789938</span>
                                </div>
                            </div>
                        </div>
                        <div className="side-link">
                            <div className="link-container">
                                <div className="link-wrapper">
                                    <Link to="./home">Home</Link>
                                </div>
                                <div className="link-wrapper">
                                    <Link to="./about">About Us</Link>
                                </div>
                                <div className="link-wrapper">
                                    <Link to="./work">How it Works?</Link>
                                </div>
                                <div className="link-wrapper">
                                    <Link to="./test">Testimonials</Link>
                                </div>
                                <div className="link-wrapper">
                                    <Link to="./help">Help</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
            </ClickAwayListener>
        </NavbarMainHeader>
    );
}

export default Navbar;
