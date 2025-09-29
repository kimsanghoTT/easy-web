import { useEffect, useState } from "react";
import style from "./games.module.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Games = () => {
    const [gameList, setGameList] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await axios.get("/source/db.json");
                setGameList(response.data);
            } catch (err) {
                console.log(err);
            }
        }
        getData();
    }, []);

    return (
        <div className={style.gamesContainer}>
            <h1>게임 목록</h1>
            <div className={style.gamesBoard}>
                {gameList.map((game) => (
                    <Link key={game.id} to={`/games/${game.id}`} state={{game:game}} className={style.card}>
                        <img src={game.image} alt={game.title} className={style.cardImage} />
                        <div className={style.cardContent}>
                            <h3>{game.title}</h3>
                            <p>{game.desc}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Games;
