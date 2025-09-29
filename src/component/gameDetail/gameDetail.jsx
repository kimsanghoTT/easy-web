import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";
import style from "./gameDetail.module.css";

const GameDetail = () => {
    const { id } = useParams();
    const targetedGame = useLocation();
     const [game, setGame] = useState(targetedGame.state?.game || null);

    useEffect(() => {
        const fetchGame = async () => {
            try {
                const response = await axios.get("/source/db.json");
                const foundGame = response.data.find(item => item.id === Number(id));
                setGame(foundGame || null);
            } catch (err) {
                console.log(err);
            }
        };
        fetchGame();
    }, [id]);

    if (!game) return <p>게임 정보를 불러오는 중입니다...</p>;

    return (
        <div className={style.gameDetailContainer}>
            <h1 className={style.title}>{game.title}</h1>
            <div className={style.detailBox}>
                <img src={game.image} alt={game.title} className={style.gameImage} />
                <div className={style.info}>
                    <p className={style.desc}>{game.desc_detail}</p>
                    <p className={style.rating}>평점: {game.rating} / 10</p>
                    <p className={style.price}>
                        가격: {game.price === 0 ? "무료" : `${game.price}원`}
                    </p>
                    {game.recommend && <span className={style.recommend}>추천 게임!</span>}
                    {game.discountable && <span className={style.discount}>할인 가능</span>}
                </div>
            </div>
        </div>
    );
};

export default GameDetail;
