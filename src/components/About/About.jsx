import "./About.css";
import girl from "../../assets/girl.svg";

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about__content">
                <h2 className="about__title">Sobre mí</h2>
                <p className="about__paragraph">
                    Soy Alejandro Freire, estudiante de Desarrollo de Software en
                    la Escuela Politécnica Nacional (EPN), en Quito, Ecuador.
                </p>
                <p className="about__paragraph">
                    Me gusta crear interfaces limpias y funcionales con React.
                    Aquí encuentras mis proyectos y mi experiencia.
                </p>
                <a href="https://github.com/Alemniscatee/" className="btn btn__light" target="_blank" rel="noreferrer">
                    Mi GitHub
                </a>
            </div>

            <figure className="about__figure">
                <img src={girl} className="about__picture" alt="Alejandro Freire" />
            </figure>
        </section>
    );
};

export default About;
