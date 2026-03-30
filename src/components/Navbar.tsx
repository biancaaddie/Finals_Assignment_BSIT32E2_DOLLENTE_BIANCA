import { NavLink } from "react-router-dom";

export default function Navbar() {
  const getClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <h2 className="logo">Personal Website</h2>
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
    </nav>
  );
}