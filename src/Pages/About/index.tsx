import { useEffect } from "react";
import { Container } from "@mui/material";
import { useNavigate } from "react-router";

import { AboutSection } from "./style";
import { scrollToTop } from "../../global";

import logo from "../../Assets/mainLogo.webp";
import aboutBackground from "../../Assets/adminBackground.webp";
import makeYourMark from "../../Assets/AboutUs/MakeYourMark.svg";
import aboutUsSmoke from "../../Assets/AboutUs/aboutUsSmoke.webp";
import aboutSecondContent1 from "../../Assets/AboutUs/aboutSecondContent1.svg";
import aboutSecondContent2 from "../../Assets/AboutUs/aboutSecondContent2.svg";
import aboutSecondContent3 from "../../Assets/AboutUs/aboutSecondContent3.svg";
import aboutBackgroundAbove from "../../Assets/AboutUs/aboutBackgroundAbove.webp";

function About() {
    const navigate = useNavigate();

    useEffect(() => {
        scrollToTop();
    }, []);

    return (
        <AboutSection>
            <section id="first-half-content">
                <header>
                    <img alt="logo" src={logo} onClick={() => navigate("/")} />
                    <h1>
                        SportZentric{" "}
                        <img alt="Make Your Mark" src={makeYourMark} />
                    </h1>
                </header>

                <Container sx={{ padding: 0 }}>
                    <p>
                        At SportZentric we are providing a marketplace for all
                        the sports enthusiast and people who want to take extra
                        steps for sports development. We aim to motivate,
                        encourage, inspire, promote sports by providing omni
                        platform for all the sport's needs. One stop shop for
                        all your sports needs from scratch from finding the
                        right person for your training, to court booking, to
                        overall player development, to being on the field to
                        create your mark. We will help you overcome your sports
                        hurdle by providing 360-degree sports development with
                        continues engagement and skill up-gradation.
                    </p>

                    <div>
                        <p>
                            SportZentric wants to improve sports performance at
                            the elite level, fueling strong demand across the
                            spectrum of sports. Demand will continue to grow for
                            sports training and development. The rate of the
                            grassroot participation is low, but the scale and
                            potential is immense.
                            <br />
                            <br />
                            <br />
                            We want to integrate sports science in business
                            model; nutritionist, physio, Health & injury, sports
                            education, equipment knowledge which will leads to
                            effort to maximize player performance.
                        </p>
                    </div>
                </Container>

                <img alt="center-image" src={aboutBackground} />
                <img alt="above-image" src={aboutBackgroundAbove} />
                <img alt="smoke-image" src={aboutUsSmoke} />
            </section>

            <section id="second-half-content">
                <Container sx={{ padding: 0 }}>
                    <div>
                        <p>
                            <span>For Player (User)</span>
                            This is an interactive platform for all your sports
                            needs that allows you to find the right
                            mentor/trainer/coach for you, track your progress,
                            improve your specific skill set, career counselling
                            with tailor made services for your specific demand.
                            With our 360-degree sports development you can
                            realise your potential to the fullest and dream more
                            and achieve your dreams, increase your love for the
                            sports. Help you and your buddies grow with the help
                            of healthy competition by setting goals with
                            co-buddies. Get yourself de-stressed with many
                            available options for your sports need.
                        </p>
                        <img src={aboutSecondContent1} />
                    </div>

                    <div>
                        <img src={aboutSecondContent2} />
                        <p>
                            <span>For coach (Service provider)</span>
                            We want to help coach get visibility, get players,
                            jobs, development, growth, opportunities.
                            Personality and sports vocabulary development for
                            coaches is Sportzentric responsibility. Get users
                            for the coaches, earlier coaches were getting users
                            from zone 1 but through the application they can
                            cater the needs for a longer radius like zone 2,3 as
                            well. Leader-board for reward and recognition.
                            Platform for marketing and advertisement.
                        </p>
                    </div>

                    <div>
                        <p>
                            <span>For Parent</span>
                            We want to help you de-clutter your concerns
                            regarding sports and providing 360 degree sports
                            development. Giving you multiple features from
                            choosing the court to coach to your kid’s location
                            for safety purpose, payment security. To help your
                            kid realise their potential and change the
                            perception for sports.
                        </p>

                        <img src={aboutSecondContent3} />
                    </div>
                </Container>
            </section>
        </AboutSection>
    );
}

export default About;
