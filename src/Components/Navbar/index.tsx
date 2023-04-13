import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SearchBar from "../SearchBar";
import { SelectorInterface } from "../..";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import ProfileButton from "../ProfileButton";
import target from "../../Assets/target.svg";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";

function Navbar() {
    const navigate = useNavigate();
    const urlLocation = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const [top, setTop] = useState(true);

    const isHomePage = urlLocation.pathname === "/";
    const isProfilePage = urlLocation.pathname === "/profile";
    const isRegistrationPage = urlLocation.pathname === "/registration";

    const authToken = selector.authSlice?.userToken;
    const IsRegistered = selector.authSlice?.userIsRegistered;

    // NAVBAR SHADOW
    useEffect(() => {
        const scrollHandler = () => {
            window.pageYOffset > 30 ? setTop(false) : setTop(true);
        };
        window.addEventListener("scroll", scrollHandler);
        return () => window.removeEventListener("scroll", scrollHandler);
    }, [top]);

    return (
        <NavbarMainHeader top={!top}>
            <nav>
                <img
                    onClick={() =>
                        isRegistrationPage && !IsRegistered
                            ? null
                            : navigate("/")
                    }
                    src={mainLogo}
                    alt="logo"
                />

                {(isHomePage || isProfilePage) && (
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
                            {authToken && IsRegistered ? (
                                <ProfileButton />
                            ) : (
                                <ButtonCustom
                                    type="button"
                                    name="get started"
                                    padding="10px 20px"
                                    disabled={false}
                                    applyWidth={false}
                                    fontSize="16px"
                                    onClick={() =>
                                        authToken && !IsRegistered
                                            ? navigate("registration")
                                            : navigate("welcome")
                                    }
                                />
                            )}
                        </div>
                    </>
                )}
            </nav>
        </NavbarMainHeader>
    );
}

export default Navbar;
