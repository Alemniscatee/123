import { useEffect, useState } from "react";
import Dashboard from "./sites/Dashboard.jsx";
import Login from "./sites/Login.jsx";
import Register from "./sites/Register.jsx";

const App = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (route === "#/login" || route === "#/register") {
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
  if (route === "#/register") return <Register />;

  return <Dashboard />;
}

export default App
