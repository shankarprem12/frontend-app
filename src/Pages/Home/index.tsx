import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import "swiper/css/navigation";
import "swiper/css";

import { HomeSection } from "./style";
import Card from "../../Components/Card";

function Home() {
    return (
        <HomeSection>
            <header>
                <div>
                    <h1>sportzentric</h1>
                    <p>make your mark</p>
                </div>
            </header>
            <article>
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
            </article>
        </HomeSection>
    );
}

export default Home;
