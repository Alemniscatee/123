import "./sites.css";

const Register = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.hash = "#/dashboard";
    };

    return (
        <div className="site">
            <nav className="site__nav">
                <a className="site__logo" href="#inicio">Alejandro Freire</a>
                <ul className="site__menu">
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#about">Sobre Mí</a></li>
                    <li><a href="#projects">Proyectos</a></li>
                    <li><a href="#experience">Experiencia</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                </ul>
            </nav>

            <main className="site__main">
                <h1 className="site__title">Crear <span>cuenta</span></h1>
                <p className="site__subtitle">Completa tus datos para registrarte.</p>

                <form className="site__panel site__form" onSubmit={handleSubmit}>
                    <label className="site__field">
                        Nombre
                        <input type="text" name="nombre" placeholder="Tu nombre" required />
                    </label>
                    <label className="site__field">
                        Correo
                        <input type="email" name="correo" placeholder="correo@ejemplo.com" required />
                    </label>
                    <label className="site__field">
                        Contraseña
                        <input type="password" name="password" placeholder="••••••••" required />
                    </label>
                    <label className="site__field">
                        Repetir contraseña
                        <input type="password" name="password2" placeholder="••••••••" required />
                    </label>
                    <button className="btn btn__light" type="submit">Registrarme</button>
                </form>

                <p className="site__text">
                    ¿Ya tienes cuenta?
                    <a className="site__link" href="#/login"> Inicia sesión</a>
                </p>
                <a className="site__back" href="#inicio">← Volver al portafolio</a>
            </main>

            <div className="site__footer">© 2026 Alejandro Freire</div>
        </div>
    );
};

export default Register;
