import "./Experience.css";

const experience = [
    {
        year: "2025 - Actualidad",
        title: "Estudiante de Desarrollo de Software",
        place: "Escuela Politécnica Nacional (EPN)",
        description: "Formación en programación, bases de datos y desarrollo web.",
    },
    {
        year: "2025",
        title: "Proyectos personales con React",
        place: "Portafolio y aplicaciones web",
        description: "Creación de interfaces responsivas con React y CSS.",
    },
    {
        year: "2024",
        title: "Fundamentos de programación",
        place: "Cursos y práctica propia",
        description: "Lógica, HTML, CSS y JavaScript básico.",
    },
];

const Experience = () => {
    return (
        <section id="experience" className="experience">
            <h2 className="experience__title">Experiencia</h2>
            <ul className="experience__list">
                {experience.map((item) => (
                    <li className="experience__item" key={item.title}>
                        <span className="experience__year">{item.year}</span>
                        <h3 className="experience__name">{item.title}</h3>
                        <p className="experience__place">{item.place}</p>
                        <p className="experience__text">{item.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Experience;
