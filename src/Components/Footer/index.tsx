import { Link } from "react-router-dom";
import { Paper, Box, Container } from "@mui/material";

import Paths from "../../utils/Paths";
import { footerStyles } from "./style";
import { scrollToTop } from "../../global";

import mainLogo from "../../Assets/mainLogo.webp";
import footerFb from "../../Assets/footerFb.svg";
// import footerInsta from "../../Assets/footerInsta.svg";
import footerYoutube from "../../Assets/footerYoutube.svg";

const fbLink =
    "https://www.facebook.com/profile.php?id=100087769971545&mibextid=LQQJ4d";
const youtubeLink = "https://youtube.com/@sportzentric";
const email = "support@sportzentric.com";
const emailSubject = "SportZentric - Regarding any complaint/enquiry";

function Footer() {
    return (
        <Box sx={footerStyles} component="footer">
            <Paper elevation={3}>
                <Container>
                    <div onClick={() => scrollToTop()}>
                        <img src={mainLogo} alt="SportZentric-logo" />
                        <span>SportZentric</span>
                    </div>

                    {/* <div>
                    <h2>About us</h2>
                    <Link to={Paths.ABOUT_US}>Who We Are</Link>
                    <a href="#">Value Proposition</a>
                </div> */}

                    {/* <div>
                    <h2>Our services</h2>
                    <a href="#">Hire a Coach</a>
                    <a href="#">Lorem Ipsum</a>
                </div> */}

                    <div>
                        <h2>Legal</h2>
                        <Link to={Paths.PRIVACY_POLICY}>Privacy Policy</Link>
                        <Link to={Paths.TERMS_OF_SERVICES}>
                            Terms of Service
                        </Link>
                    </div>

                    <div>
                        <h2>Support</h2>
                        <a
                            href={`mailto:${email}?subject=${emailSubject}`}
                            target="_blank"
                        >
                            Contact us
                        </a>
                    </div>

                    <div>
                        <h2>Follow us</h2>
                        <div>
                            <a href={youtubeLink} target="_blank">
                                <img src={footerYoutube} alt="youtube-link" />
                                Youtube
                            </a>
                            <a href={fbLink} target="_blank">
                                <img src={footerFb} alt="fb-link" />
                                Facebook
                            </a>
                        </div>
                        {/* <a href="#" target="_blank">
                        <img src={footerInsta} alt="insta-link" />
                        Instagram
                    </a> */}
                    </div>
                </Container>
            </Paper>
        </Box>
    );
}

export default Footer;
