import { useEffect, useState } from "react";
import About from "./components/About/About.jsx";
import Experience from "./components/Experience/Experience.jsx";
import Footer from "./components/footer/footer.jsx";
import Header from "./components/header/Header.jsx";
import Projects from "./components/Projects/projects.jsx";
import Dashboard from "./sites/Dashboard.jsx";
import Login from "./sites/Login.jsx";

const App = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (route === "#/login" || route === "#/dashboard") {
      window.scrollTo(0, 0);
      return;
    }
    const id = route.replace("#", "");
    if (id) {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView();
    }
  }, [route]);

  if (route === "#/login") return <Login />;
  if (route === "#/dashboard") return <Dashboard />;

  return (
    <>
      <Header />
      <About />
      <Experience />
      <Projects />
      <Footer />
    </>
  );
}

export default App
