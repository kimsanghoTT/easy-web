import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import style from "./layout.module.css";

const Header = () => {
    const [login, setLogin] = useState(false);

    return(
        <header className={style.header}>
            <div className={style.headerUpper}>
                <h1 className={style.logoBox}>
                    <Link to="/">
                        <img src="/source/images/logo.png" alt="logo" />
                        <span>GAME</span>
                        <span>START</span>
                    </Link>
                </h1>
                <div className={style.loginBtn}>
                    <button onClick={() => setLogin(prev => !prev)}>
                        {login ? "로그아웃" : "로그인"}
                    </button>
                </div>
            </div>
            <nav className={style.headerLower}>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                    isActive ? `${style.navLink} ${style.active}` : style.navLink
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/games"
                    className={({ isActive }) =>
                    isActive ? `${style.navLink} ${style.active}` : style.navLink
                    }
                >
                    Games
                </NavLink>
                <NavLink
                    to="/tips"
                    className={({ isActive }) =>
                    isActive ? `${style.navLink} ${style.active}` : style.navLink
                    }
                >
                    Tips
                </NavLink>
            </nav>
        </header>
    )
}
export default Header;
