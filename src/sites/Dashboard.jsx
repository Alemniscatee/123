import "./sites.css";

const Dashboard = () => {
    return (
        <div className="site">
            <nav className="site__nav">
                <a className="site__logo" href="#inicio">Alejandro Freire</a>
                <ul className="site__menu">
                    <li><a href="#/dashboard" className="active">Dashboard</a></li>
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#projects">Proyectos</a></li>
                    <li><a href="#/login">Salir</a></li>
                </ul>
            </nav>

            <main className="site__main site__main--wide">
                <h1 className="site__title">Mi <span>dashboard</span></h1>
                <p className="site__subtitle">Resumen de tus proyectos y actividad.</p>

                <section className="site__grid">
                    <article className="site__card">
                        <h3>Proyectos</h3>
                        <p className="site__number">3</p>
                        <p>Proyectos publicados en el portafolio.</p>
                    </article>
                    <article className="site__card">
                        <h3>Experiencia</h3>
                        <p className="site__number site__number--purple">3</p>
                        <p>Registros en tu trayectoria.</p>
                    </article>
                    <article className="site__card">
                        <h3>Mensajes</h3>
                        <p className="site__number">0</p>
                        <p>Mensajes pendientes por responder.</p>
                    </article>
                </section>

                <a className="site__back" href="#/login">← Cerrar sesión</a>
            </main>

            <div className="site__footer">© 2026 Alejandro Freire</div>
        </div>
    );
};

export default Dashboard;
