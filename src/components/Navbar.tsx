import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const context = useContext(ThemeContext);

  if (!context) return null;

  const { setTheme, theme } = context;

  const getClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <h2 className="logo">Personal Website</h2>

      <div className="nav-right">
        <div className="nav-links">
          <NavLink to="/" className={getClassName}>
            Home
          </NavLink>
          <NavLink to="/about" className={getClassName}>
            About Me
          </NavLink>
          <NavLink to="/contact" className={getClassName}>
            Contact Me
          </NavLink>
        </div>

        <div className="theme-switcher">
          <button
            type="button"
            className={theme === "light" ? "theme-button selected" : "theme-button"}
            onClick={() => setTheme("light")}
          >
            Light
          </button>
          <button
            type="button"
            className={theme === "dark" ? "theme-button selected" : "theme-button"}
            onClick={() => setTheme("dark")}
          >
            Dark
          </button>
          <button
            type="button"
            className={theme === "ocean" ? "theme-button selected" : "theme-button"}
            onClick={() => setTheme("ocean")}
          >
            Ocean
          </button>
        </div>
      </div>
    </nav>
  );
}