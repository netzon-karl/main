// src/components/Header.jsx
import { useState, useEffect } from "react";
import "./Header.css"; // optional for styling

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activePage, setActivePage] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Determine active page from current URL
    const currentPath = window.location.pathname;
    if (currentPath.includes("about")) {
      setActivePage("about");
    } else if (currentPath.includes("services")) {
      setActivePage("services");
    } else if (currentPath.includes("projects")) {
      setActivePage("projects");
    } else if (currentPath.includes("contact")) {
      setActivePage("contact");
    } else {
      setActivePage("home");
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        {/* Logo */}
        <a href="/" className="logo">
          <img
            src="https://www.netzongroup.com/wp-content/uploads/2025/05/Logo_FV-1-1.svg"
            alt="Netzon Group Logo"
            width="150"
            height="150"
          />
        </a>

        {/* Navigation */}
        <nav className="nav">
          <ul className="nav-list">
            <li>
              <a href="/" className={activePage === "home" ? "active" : ""}>
                Home
              </a>
            </li>
            <li>
              <a href="/about" className={activePage === "about" ? "active" : ""}>
                About Us
              </a>
            </li>
            <li>
              <a href="/services" className={activePage === "services" ? "active" : ""}>
                Services
              </a>
            </li>
            <li>
              <a href="/projects" className={activePage === "projects" ? "active" : ""}>
                Projects
              </a>
            </li>
            <li>
              <a href="/contact" className={activePage === "contact" ? "active" : ""}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;