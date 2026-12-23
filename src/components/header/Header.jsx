import { Link } from "react-router-dom";
import Main from "../Main/main.jsx";
import "./Header.css";

const Header = () => {
    return (
    <header className="header" id="inicio">
        <div className="header__glow header__glow--one"></div>
        <div className="header__glow header__glow--two"></div>

        <nav className="navbar__container">
            <p className="navbar__logo">Alejandro Freire</p>
            <ul className="navbar__menu">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#about">Sobre Mí</a></li>
                <li><a href="#projects">Proyectos</a></li>
                <li><a href="#experience">Experiencia</a></li>
                <li><a href="#contacto">Contacto</a></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
            </ul>
        </nav>

        <Main />

        <div className="header__footer">
            <span>© 2026</span>
        </div>
    </header>
    );
};

export default Header;
