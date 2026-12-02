import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="WeatherMandu home">
        <span className="brand-mark" aria-hidden="true">☼</span>
        <span>WeatherMandu</span>
      </NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
