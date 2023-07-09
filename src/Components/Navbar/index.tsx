import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { Box, Container, IconButton, Avatar, Stack } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";

import Paths from "../../utils/Paths";
import SideDrawer from "../Admin/SideDrawer";
import UserRoles from "../../utils/UserRoles";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import sidebarProfile from "../../Assets/profile-space.png";
import location_circle from "../../Assets/location_circle.svg";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";
import { SideNavListInterface } from "./Navbar";

const listItemsArr: readonly SideNavListInterface[] = [
    {
        title: "Home",
        link: "#",
    },
    {
        title: "About Us",
        link: "#",
    },
    {
        title: "How it Works?",
        link: "#",
    },
    {
        title: "Testimonials",
        link: "#",
    },
    {
        title: "Help",
        link: "#",
    },
];

function Navbar() {
    const [sidebar, setSidebar] = useState(false);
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

                <SideDrawer
                    open={sidebar}
                    direction="left"
                    setOpen={setSidebar}
                    width={300}
                >
                    <CloseIcon
                        sx={{ margin: "0.75rem" }}
                        onClick={() => setSidebar(false)}
                    />
                    <Box
                        sx={{
                            margin: "1rem",
                            width: "12rem",
                            backgroundColor: "whitesmoke",
                            padding: "0.5rem",
                            borderRadius: "4rem",
                            "& p, span": {
                                fontFamily: "var(--fontPoppins) !important",
                            },
                        }}
                    >
                        <Stack direction="row" alignItems="center" gap="1rem">
                            <Avatar alt="" src={sidebarProfile} />
                            <div>
                                <p>Rahul Sharma</p>
                                <span>9958789938</span>
                            </div>
                        </Stack>
                    </Box>
                    <Stack
                        padding="1rem 0"
                        sx={{
                            "& a": {
                                fontFamily: "var(--fontPoppins) !important",

                                ":active": { color: "var(--color-primary)" },
                            },
                        }}
                    >
                        {listItemsArr.map((item: SideNavListInterface) => (
                            <Link
                                key={item.title}
                                style={{
                                    padding: "1rem",
                                    borderBottom: "0.5px solid #d1d1d1",
                                    fontWeight: "var(--font500)",
                                }}
                                to={item.link}
                            >
                                {item.title}
                            </Link>
                        ))}
                    </Stack>
                </SideDrawer>
            </Container>
        </NavbarMainHeader>
    );
}

export default Navbar;
