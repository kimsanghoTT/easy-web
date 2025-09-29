import axios from "axios";
import { useEffect, useState } from "react";
import style from "./home.module.css"
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';
import RecommendCard from "./home_recommend_card";
import { Link } from "react-router-dom";

const Home = () => {
    const [gameList, setGameList] = useState([]);
    const [recommendedGames, setRecommendedGames] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try{
                const response = await axios.get("/source/db.json");
                if(response.status === 200) {
                    const recommendedFourItems = [...response.data].filter(item => item.recommend).sort(() => 0.5 - Math.random()).slice(0,4);

                    setGameList(response.data);
                    setRecommendedGames(recommendedFourItems);              
                }
            }
            catch(err){
                console.log(err);
                
            }
        }
        getData();
    },[])

    return(
        <div className={style.homeContainer}>
            <Swiper
                spaceBetween={20}
                loop={true}
                autoplay={{ delay: 2500 }}
                modules={[Pagination]}
                pagination={{ clickable: true }}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    464: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                    3000: { slidesPerView: 5 },
                }}
                className={style.homeSwiper}
            >
                {[...gameList].sort(() => 0.5 - Math.random()).slice(0,8).map(game => (
                    <SwiperSlide key={game.id} className={style.homeSwiperSlide}>
                        <Link to={`/games/${game.id}`} state={{game:game}}>
                            <img src={game.image} alt={game.title} />
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <section>
                <div className={style.introBox}>
                    <h1>
                        <span>다양한 게임을 한 곳에서 만나세요</span>
                        <span>추천 게임과 인기 게임을 모아보실 수 있습니다</span>
                    </h1>
                    <div className={style.textArea}>
                        <p>이 사이트에서는 최신 인기 게임과 추천 게임 정보를 한눈에 확인할 수 있습니다.</p>
                        <p>이번 주 PICK 게임을 통해 새로운 모험과 재미를 경험해 보세요.</p>
                        <p>장르별 게임을 탐색하며 취향에 맞는 게임을 쉽게 찾아 즐기실 수 있습니다.</p>
                    </div>
                </div>
                <div className={style.recommendBox}>
                    <h2>이번 주의 PICK</h2>
                    <RecommendCard recommendedGames={recommendedGames}/>
                </div>
            </section>
        </div>
    )
}
export default Home;