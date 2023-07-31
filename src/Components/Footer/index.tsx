import { Link } from "react-router-dom";
import { Container, Paper } from "@mui/material";

import Paths from "../../utils/Paths";
import { footerStyles } from "./style";
import { scrollToTop } from "../../global";

import mainLogo from "../../Assets/mainLogo.webp";
import footerFb from "../../Assets/footerFb.svg";
import footerInsta from "../../Assets/footerInsta.svg";
import footerYoutube from "../../Assets/footerYoutube.svg";

function Footer() {
    return (
        <Container sx={footerStyles} component="footer">
            <Paper elevation={3}>
                <div onClick={() => scrollToTop()}>
                    <img src={mainLogo} alt="sportZentric-logo" />
                    <span>SportZentric</span>
                </div>

                <div>
                    <h2>About us</h2>
                    <Link to={Paths.ABOUT_US}>Who We Are</Link>
                    <a href="#">Value Proposition</a>
                </div>

                <div>
                    <h2>Our services</h2>
                    <a href="#">Hire a Coach</a>
                    <a href="#">Lorem Ipsum</a>
                </div>

                <div>
                    <h2>Legal</h2>
                    <Link to={Paths.PRIVACY_POLICY}>Privacy Policy</Link>
                    <Link to={Paths.TERMS_OF_SERVICES}>Terms of Service</Link>
                </div>

                <div>
                    <h2>Support</h2>
                    <a href="#">Contact</a>
                    <a href="#">Lorem Ipsum</a>
                </div>

                <div>
                    <h2>Follow us</h2>
                    <a href="#">
                        <img src={footerYoutube} alt="youtube-link" />
                        Youtube
                    </a>
                    <a href="#">
                        <img src={footerFb} alt="fb-link" />
                        Facebook
                    </a>
                    <a href="#">
                        <img src={footerInsta} alt="insta-link" />
                        Instagram
                    </a>
                </div>
            </Paper>
        </Container>
    );
}

export default Footer;
