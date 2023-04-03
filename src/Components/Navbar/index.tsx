import { useEffect, useState } from "react";
import ButtonCustom from "../ButtonCustom";

// IMAGES
import target from "../../Assets/target.svg";
import location from "../../Assets/location.svg";
import mainLogo from "../../Assets/mainLogo.webp";
import searchFilter from "../../Assets/searchFilter.svg";
import { NavbarMainHeader } from "./style";

function Navbar() {
    const [top, setTop] = useState(true);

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
                <div>
                    <img src={mainLogo} alt="logo" />
                    <input type="search" placeholder="search for sports" />
                    <img src={searchFilter} alt="filter" />
                </div>
                <div>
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
                    <ButtonCustom
                        type="button"
                        name="get started"
                        padding="10px 20px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                    />
                </div>
            </nav>
        </NavbarMainHeader>
    );
}

export default Navbar;
