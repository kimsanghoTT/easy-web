import style from "./layout.module.css"

const Footer = () => {

    return(
        <footer className={style.footer}>
            <p>&copy; {new Date().getFullYear()} Game Start</p>
        </footer>
    )
}
export default Footer;