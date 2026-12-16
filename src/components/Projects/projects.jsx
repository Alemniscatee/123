import "./projects.css";
import job1 from '../../assets/portfolio1.jpg';
import job2 from '../../assets/portfolio2.jpg';
import job3 from '../../assets/portfolio3.jpg';

const Projects = () => {
  return (
    <section id="projects" className="projects">
        <h2 className="projects__title">Proyectos</h2>
        <div className="projects__grid">
            <figure className="card">
                <img src={job1} alt="Proyecto 1" />
            </figure>
            <figure className="card">
                <img src={job2} alt="Proyecto 2" />
            </figure>
            <figure className="card">
                <img src={job3} alt="Proyecto 3" />
            </figure>
        </div>
    </section>
  );
};

export default Projects;
