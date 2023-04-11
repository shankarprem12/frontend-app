import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NavbarMainHeader } from "./style";
import mainLogo from "../../../Assets/mainLogo.webp";

function NavbarAuth() {
    const navigate = useNavigate();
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
                <img onClick={() => navigate("/")} src={mainLogo} alt="logo" />
            </nav>
        </NavbarMainHeader>
    );
}

export default NavbarAuth;
