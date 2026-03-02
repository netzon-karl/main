import { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Services from "./pages/Services";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    const handleNavigation = () => {
      const path = window.location.pathname;
      if (path.includes("about")) {
        setCurrentPage("about");
      } else if (path.includes("services")) {
        setCurrentPage("services");
      } else if (path.includes("projects")) {
        setCurrentPage("projects");
      } else if (path.includes("contact")) {
        setCurrentPage("contact");
      } else {
        setCurrentPage("home");
      }
    };

    handleNavigation();
    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  return (
    <div>
      <Header />
      {currentPage === "home" ? <Home /> : null}
      {currentPage === "about" ? <About /> : null}
      {currentPage === "services" ? <Services />: null}
      {currentPage === "projects" ? <Projects />: null}
      {currentPage === "contact" ? <Contact /> : null}
    </div>
  );
}

export default App;
