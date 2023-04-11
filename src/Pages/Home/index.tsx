import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import "swiper/css/navigation";
import "swiper/css";
import { StyledCardImage, HomeSection } from "./style";
import Card from "../../Components/Card";

import BasketBall from "../../Assets/SportsCategory/BasketBall.png";
import Athletics from "../../Assets/SportsCategory/Athletics.png";
import Badminton from "../../Assets/SportsCategory/Badminton.png";
import Boxing from "../../Assets/SportsCategory/Boxing.png";
import Chess from "../../Assets/SportsCategory/Chess.png";
import Football from "../../Assets/SportsCategory/Football.png";
import Hockey from "../../Assets/SportsCategory/Hockey.png";
import Karate from "../../Assets/SportsCategory/Karate.png";
import Skating from "../../Assets/SportsCategory/Skating.png";
import Wrestling from "../../Assets/SportsCategory/Wrestling.png";
import sportsCategoryArrow from "../../Assets/SportsCategory/sportsCategoryArrow.svg";

const sportsArray = [
    BasketBall,
    Athletics,
    Badminton,
    Boxing,
    Chess,
    Football,
    Hockey,
    Karate,
    Skating,
    Wrestling,
];

function Home() {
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
                {sportsArray.map((item, index) => (
                    <a href="#" key={index}>
                        <div>
                            <StyledCardImage image={item} />
                        </div>
                        <div>
                            <span>Basketball</span>
                            <img src={sportsCategoryArrow} alt="arrow" />
                        </div>
                    </a>
                ))}
            </section>
        </HomeSection>
    );
}

export default Home;
