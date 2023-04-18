import { Link } from "react-router-dom";
import { StyledCardImage, HomeSection } from "./style";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import Card from "../../Components/Card";
import "swiper/css/navigation";
import "swiper/css";

import { scrollToTop } from "../../global";
import Chess from "../../Assets/SportsCategory/Chess.png";
import Boxing from "../../Assets/SportsCategory/Boxing.png";
import Hockey from "../../Assets/SportsCategory/Hockey.png";
import Karate from "../../Assets/SportsCategory/Karate.png";
import Skating from "../../Assets/SportsCategory/Skating.png";
import Football from "../../Assets/SportsCategory/Football.png";
import Athletics from "../../Assets/SportsCategory/Athletics.png";
import Badminton from "../../Assets/SportsCategory/Badminton.png";
import Wrestling from "../../Assets/SportsCategory/Wrestling.png";
import BasketBall from "../../Assets/SportsCategory/BasketBall.png";
import sportsCategoryArrow from "../../Assets/SportsCategory/sportsCategoryArrow.svg";
import Paths from "../../utils/Paths";

const sportsArray = [
    { name: "basketBall", img: BasketBall },
    { name: "athletics", img: Athletics },
    { name: "badminton", img: Badminton },
    { name: "boxing", img: Boxing },
    { name: "chess", img: Chess },
    { name: "football", img: Football },
    { name: "hockey", img: Hockey },
    { name: "karate", img: Karate },
    { name: "skating", img: Skating },
    { name: "wrestling", img: Wrestling },
];

function Home() {
    scrollToTop();

    return (
        <HomeSection>
            <header>
                <div>
                    <h1>sportzentric</h1>
                    <p>make your mark</p>
                </div>
            </header>
            {/* <article>
                <Swiper
                    speed={1500}
                    slidesPerView={4}
                    spaceBetween={40}
                    pagination={{ clickable: true }}
                    modules={[Navigation, Autoplay]}
                    autoplay={{
                        delay: 7000,
                        pauseOnMouseEnter: false,
                        disableOnInteraction: false,
                    }}
                    loop
                    navigation
                >
                    {Array.from(Array(10).keys()).map((item: number) => (
                        <SwiperSlide key={item}>
                            <Card />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </article> */}
            <section>
                {sportsArray.map(({ name, img }) => (
                    <Link to={`${Paths.SPORTS_COACHES}?sports=${name}`} key={name}>
                        <div>
                            <StyledCardImage image={img} />
                        </div>
                        <div>
                            <span>{name}</span>
                            <img src={sportsCategoryArrow} alt="arrow" />
                        </div>
                    </Link>
                ))}
            </section>
        </HomeSection>
    );
}

export default Home;
