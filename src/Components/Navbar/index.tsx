import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import {
    Box,
    Stack,
    Avatar,
    Container,
    ClickAwayListener,
} from "@mui/material";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";
import SideDrawer from "../Admin/SideDrawer";
import { SideNavListInterface } from "./Navbar";

import Paths from "../../utils/Paths";
import UserRoles from "../../utils/UserRoles";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import location_circle from "../../Assets/location_circle.svg";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";
import { openCloseSidebar } from "../../Redux/Slices/SideDrawerSlice";

const listItemsArr: readonly SideNavListInterface[] = [
    {
        title: "Home",
        link: "/",
    },
    {
        title: "About Us",
        link: Paths.ABOUT_US,
    },
    // {
    //     title: "How it Works?",
    //     link: "/",
    // },
    {
        title: "Terms & Conditions",
        link: Paths.TERMS_OF_SERVICES,
    },
    {
        title: "Privacy Policy",
        link: Paths.PRIVACY_POLICY,
    },
];

function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState<boolean>(true);
    const [mobileSearch, setMobileSearch] = useState<boolean>(false);

    const homePage = urlLocation.pathname === "/";
    const isCoach = selector.authSlice.userType === UserRoles.COACH;

    const aboutPage = urlLocation.pathname === Paths.ABOUT_US;
    const welcomePage = urlLocation.pathname === Paths.WELCOME;
    const termsPage = urlLocation.pathname === Paths.TERMS_OF_SERVICES;
    const registrationPage = urlLocation.pathname === Paths.REGISTRATION;
    const privacyPolicyPage = urlLocation.pathname === Paths.PRIVACY_POLICY;
    const authenticationPage = urlLocation.pathname === Paths.AUTHENTICATION;
    const termsOfServicePage = urlLocation.pathname === Paths.TERMS_OF_SERVICES;

    const showDrawer = selector.sidebarSlice.showDrawer;
    const userAccessToken = selector.authSlice.userAccessToken;
    const userLocation =
        selector.getUserDetailsSlice.userLocation.formattedAddress;
    const data = selector.getUserDetailsSlice.userData;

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

    const handleClickAway = (e: any) => {
        if (e.target.id === "search-input-id") {
            return;
        }
        setMobileSearch(false);
    };

    const closeDrawer = (booleanValue: boolean) => {
        dispatch(openCloseSidebar(booleanValue));
    };

    const showNavItems =
        !aboutPage &&
        !welcomePage &&
        !registrationPage &&
        !authenticationPage &&
        !termsOfServicePage &&
        !privacyPolicyPage;

    return (
        <NavbarMainHeader top={!top} userAccessToken={userAccessToken}>
            <ClickAwayListener onClickAway={handleClickAway}>
                <Container>
                    <nav>
                        <div className="first-child-div">
                            {!welcomePage &&
                            !registrationPage &&
                            !authenticationPage
                                ? screen.width < 465 && (
                                      <MenuIcon
                                          onClick={() =>
                                              dispatch(openCloseSidebar(true))
                                          }
                                          sx={{
                                              color: top ? "white" : "black",
                                          }}
                                      />
                                  )
                                : null}

                            {!homePage && !aboutPage && (
                                <img
                                    alt="logo"
                                    className="mr-1"
                                    onClick={() =>
                                        isCoach
                                            ? navigate(
                                                  Paths.PROFILE +
                                                      "/" +
                                                      Paths.BATCHES
                                              )
                                            : navigate("/")
                                    }
                                    src={mainLogo}
                                />
                            )}

                            {!isCoach && showNavItems ? (
                                <div>
                                    <div className="navSearchBar">
                                        <SearchBar
                                            top={top}
                                            mobileSearch={mobileSearch}
                                        />
                                    </div>

                                    {!mobileSearch && (
                                        <div
                                            className="navLocation"
                                            onClick={() =>
                                                dispatch(setLocationModal(true))
                                            }
                                        >
                                            <img
                                                src={location}
                                                alt="location"
                                            />
                                            <p>
                                                {userLocation || "Set Location"}
                                            </p>
                                            <img
                                                src={location_circle}
                                                alt="location"
                                                className="locationCircle"
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : null}
                        </div>

                        {showNavItems ? (
                            <div className="flex md:inline-flex items-center gap-2 lg:gap-6 last-child-div">
                                <div>
                                    {!userAccessToken || homePage ? (
                                        <Link
                                            className="hidden md:block"
                                            to={Paths.ABOUT_US}
                                        >
                                            About us
                                        </Link>
                                    ) : null}

                                    {!isCoach && (
                                        <div className="block md:hidden">
                                            {!mobileSearch && (
                                                <SearchIcon
                                                    sx={{
                                                        color: top
                                                            ? "white"
                                                            : "black",
                                                    }}
                                                    onClick={() =>
                                                        setMobileSearch(true)
                                                    }
                                                />
                                            )}
                                        </div>
                                    )}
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
                                        </span>
                                        <span id="effective-time">
                                            December 15, 2020
                                        </span>
                                    </>
                                ) : privacyPolicyPage ? (
                                    <>
                                        <span id="effective-date">
                                            Effective Date:
                                        </span>

                                        <span id="effective-time">
                                            July 7, 2021
                                        </span>
                                    </>
                                ) : null}
                            </p>
                        )}
                    </nav>

                    <SideDrawer
                        setOpen={closeDrawer}
                        open={showDrawer}
                        direction="left"
                        width={275}
                    >
                        <CloseIcon
                            sx={{ margin: "0.75rem" }}
                            onClick={() => dispatch(openCloseSidebar(false))}
                        />

                        <Box
                            sx={{
                                margin: "1rem",
                                // width: "80%",
                                backgroundColor: "whitesmoke",
                                padding: "0.5rem",
                                borderRadius: "4rem",

                                "& p, span": {
                                    fontFamily: "var(--fontPoppins) !important",
                                },

                                a: {
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    textTransform: "capitalize",
                                    // width: "11rem",
                                },
                            }}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                gap="0.5rem"
                            >
                                <Avatar
                                    alt="profile-image"
                                    src={data?.profileImageUrl}
                                />
                                <Stack
                                    onClick={() =>
                                        dispatch(openCloseSidebar(false))
                                    }
                                    sx={{ width: "80%" }}
                                >
                                    {userAccessToken ? (
                                        <Link to={Paths.PROFILE}>
                                            {data?.fullName}
                                        </Link>
                                    ) : (
                                        <Link to={Paths.WELCOME}>
                                            Login/Sign Up
                                        </Link>
                                    )}
                                </Stack>
                            </Stack>
                        </Box>

                        <Stack
                            padding="1rem 0"
                            sx={{
                                "& a": {
                                    fontFamily: "var(--fontPoppins) !important",

                                    ":active": {
                                        color: "var(--color-primary)",
                                    },
                                },
                            }}
                            onClick={() => dispatch(openCloseSidebar(false))}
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
            </ClickAwayListener>
        </NavbarMainHeader>
    );
}

export default Navbar;
