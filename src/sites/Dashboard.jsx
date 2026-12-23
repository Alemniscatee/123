import About from "../components/About/About.jsx";
import Experience from "../components/Experience/Experience.jsx";
import Footer from "../components/footer/footer.jsx";
import Header from "../components/header/Header.jsx";
import Projects from "../components/Projects/projects.jsx";

const Dashboard = () => {
    return (
        <>
            <Header />
            <About />
            <Experience />
            <Projects />
            <Footer />
        </>
    );
};

export default Dashboard;
