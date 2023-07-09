import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { Container, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";

import Paths from "../../utils/Paths";
import UserRoles from "../../utils/UserRoles";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import sidebarProfile from "../../Assets/profile-space.png";
import location_circle from "../../Assets/location_circle.svg";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";

function Navbar() {
    const [sidebar, setSidebar] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<boolean>(true);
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

    return (
        <NavbarMainHeader top={!top}>
            <Container>
                <nav>
                    <div className="first-child-div">
                        {!welcomePage &&
                        !registrationPage &&
                        !authenticationPage
                            ? screen.width < 465 && (
                                  <IconButton onClick={() => setSidebar(true)}>
                                      <MenuIcon
                                          sx={{
                                              color: top ? "white" : "black",
                                          }}
                                      />
                                  </IconButton>
                              )
                            : null}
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
                                    <SearchIcon
                                        sx={{ color: top ? "white" : "black" }}
                                    />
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

                {/* SIDE MENU DRAWER  */}
                <div
                    ref={sidebarRef}
                    className={`side-bar ${
                        sidebar
                            ? "left-0 transition-all"
                            : "left-[-100%] transition-all"
                    }`}
                >
                    <div className="container">
                        <CloseIcon
                            sx={{ margin: "0.75rem" }}
                            onClick={() => setSidebar(false)}
                        />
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
        </NavbarMainHeader>
    );
}

export default Navbar;
