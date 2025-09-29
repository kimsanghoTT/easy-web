import { Link } from "react-router-dom";
import style from "./home.module.css";

const RecommendCard = ({ recommendedGames }) => {
  return (
    <div className={style.recommendBoard}>
        {recommendedGames.map((game) => (
            <Link key={game.id} to={`/games/${game.id}`} state={{game:game}} className={style.card}>
                <img src={game.image} alt={game.title} className={style.cardImage} />
                <div className={style.cardContent}>
                    <h3>{game.title}</h3>
                    <p>{game.desc}</p>
                </div>
            </Link>
        ))}
    </div>
  );
};

export default RecommendCard;
