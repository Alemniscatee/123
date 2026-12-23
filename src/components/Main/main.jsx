import { Link } from "react-router-dom";
import "./Main.css";

const Main = () => {
    return (
        <main className="principal">
            <h1 className="principal__title">
                Hola, soy <span className="principal__purple">desarrollador</span>
                <br />
                de <span className="principal__lime">software</span> &amp; UI
            </h1>

            <p className="principal__description">
                <span className="principal__dot" aria-hidden="true"></span>
                Construyo productos digitales claros, rápidos y funcionales con
                atención al detalle.
            </p>

            <div className="principal__links">
                <a href="#projects">
                    <span className="principal__arrow principal__lime">→</span> proyectos
                </a>
                <a href="#about">
                    <span className="principal__arrow principal__purple">→</span> sobre mí
                </a>
            </div>

            <Link to="/dashboard" className="btn btn__light principal__dashboard">
                Dashboard
            </Link>
        </main>
    );
};

export default Main;
