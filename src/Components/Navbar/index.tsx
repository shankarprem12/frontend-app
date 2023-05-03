import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";

import Paths from "../../utils/Paths";
import target from "../../Assets/target.svg";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";

function Navbar() {
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState(true);

    const isCoach = selector.authSlice.userType === "coach";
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
            <nav>
                <img
                    onClick={() =>
                        isCoach ? navigate(Paths.PROFILE) : navigate("/")
                    }
                    src={mainLogo}
                    alt="logo"
                />

                {!welcomePage && !registrationPage && !authenticationPage ? (
                    <>
                        <SearchBar />
                        <div className="location-get-started">
                            <div className="location-select">
                                <img src={location} alt="location" />
                                <select name="location" id="location_dropdown">
                                    <option value="delhi">delhi</option>
                                    <option value="mumbai">mumbai</option>
                                    <option value="noida">noida</option>
                                    <option value="lucknow">lucknow</option>
                                </select>
                                <img src={target} alt="location" />
                            </div>
                            {userAccessToken ? (
                                <ProfileButton />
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
                    </>
                ) : null}
            </nav>
        </NavbarMainHeader>
    );
}

export default Navbar;
