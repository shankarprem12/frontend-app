import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SearchBar from "../SearchBar";
import { NavbarMainHeader } from "./style";
import ButtonCustom from "../ButtonCustom";
import target from "../../Assets/target.svg";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import LogoutProfileButton from "../LogoutProfileButton";

function Navbar() {
    const urlLocation = useLocation();
    const navigate = useNavigate();
    const [top, setTop] = useState(true);

    const isHomePage = urlLocation.pathname === "/";
    const isUserLogin = urlLocation.pathname.split("-")[1] === "profile";
    const authToken = localStorage.getItem("authToken");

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
                <img onClick={() => navigate("/")} src={mainLogo} alt="logo" />

                {(isHomePage || isUserLogin) && (
                    <>
                        <SearchBar />
                        <div className="location-get-started">
                            <div>
                                <img src={location} alt="location" />
                                <select name="location" id="location_dropdown">
                                    <option value="delhi">delhi</option>
                                    <option value="mumbai">mumbai</option>
                                    <option value="noida">noida</option>
                                    <option value="lucknow">lucknow</option>
                                </select>
                                <img src={target} alt="location" />
                            </div>
                            {authToken ? (
                                <LogoutProfileButton />
                            ) : (
                                <ButtonCustom
                                    type="button"
                                    name="get started"
                                    padding="10px 20px"
                                    disabled={false}
                                    applyWidth={false}
                                    fontSize="16px"
                                    onClick={() => navigate("welcome")}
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
