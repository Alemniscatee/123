import "./footer.css";

const Footer = () => {
  return (
    <footer id="contacto" className="footer">
        <h2 className="footer__title">Contacto</h2>
        <div className="footer__links">
            <a href="tel:+593967340369">0967340369</a>
            <a href="mailto:alejandro.freire@epn.edu.ec">alejandro.freire@epn.edu.ec</a>
            <a href="mailto:freirealejo10c@gmail.com">freirealejo10c@gmail.com</a>
            <a href="#contacto">Quito, Ecuador</a>
        </div>
        <p className="footer__copy">© 2026 Alejandro Freire</p>
    </footer>
  );
};

export default Footer;
