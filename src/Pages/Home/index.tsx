import { scrollToTop } from "../../global";
import { Container } from "../../Style/style";
import { HomeSection } from "./style";

import Boxing from "../../Assets/SportsCategory/Boxing.png";
import Hockey from "../../Assets/SportsCategory/Hockey.png";
import Football from "../../Assets/SportsCategory/Football.png";
import Athletics from "../../Assets/SportsCategory/Athletics.png";
import Badminton from "../../Assets/SportsCategory/Badminton.png";
import Wrestling from "../../Assets/SportsCategory/Wrestling.png";
import BasketBall from "../../Assets/SportsCategory/BasketBall.png";
import sportsArrow from "../../Assets/SportsCategory/sportsArrow.svg";

const sportsArray = [
    { name: "basketBall", img: BasketBall },
    { name: "athletics", img: Athletics },
    { name: "badminton", img: Badminton },
    { name: "boxing", img: Boxing },
    { name: "chess", img: Boxing },
    { name: "football", img: Football },
    { name: "hockey", img: Hockey },
    { name: "karate", img: Athletics },
    { name: "skating", img: BasketBall },
    { name: "wrestling", img: Wrestling },
];

function Home() {
    scrollToTop();

    return (
        <HomeSection>
            <header>
                <Container>
                    <h1>sportzentric</h1>
                    <p>make your mark</p>
                    <p>
                        360 &deg; sports centric development, a marketplace for
                        all your sport needs
                    </p>
                </Container>
            </header>
            <section>
                <Container>
                    {sportsArray.map(({ name, img }) => (
                        <article key={name}>
                            <img src={img} alt={name} />
                            <div>
                                <span>{name}</span>
                                <img src={sportsArrow} alt="arrow" />
                            </div>
                        </article>
                    ))}
                </Container>
            </section>
        </HomeSection>
    );
}

export default Home;
