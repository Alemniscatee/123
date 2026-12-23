import { Link, useNavigate } from "react-router-dom";
import "./sites.css";

const Register = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/dashboard");
    };

    return (
        <div className="site">
            <nav className="site__nav">
                <Link className="site__logo" to="/#inicio">Alejandro Freire</Link>
                <ul className="site__menu">
                    <li><Link to="/#inicio">Inicio</Link></li>
                    <li><Link to="/#about">Sobre Mí</Link></li>
                    <li><Link to="/#projects">Proyectos</Link></li>
                    <li><Link to="/#experience">Experiencia</Link></li>
                    <li><Link to="/#contacto">Contacto</Link></li>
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
                    <Link className="site__link" to="/login"> Inicia sesión</Link>
                </p>
                <Link className="site__back" to="/">← Volver al portafolio</Link>
            </main>

            <div className="site__footer">© 2026 Alejandro Freire</div>
        </div>
    );
};

export default Register;
