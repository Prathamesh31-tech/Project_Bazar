import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/projectbazaar-logo.svg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand-block" to="/">
        <img src={logo} alt="ProjectBazaar logo" className="brand-logo" />
        <div className="brand-copy">
          <p>ProjectBazaar</p>
          <span>Sell Projects With Premium Presence</span>
        </div>
      </Link>

      <div className="nav-right">
        <nav className={`nav-bar ${menuOpen ? "open" : ""}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="nav-cta">
          <a className="whatsapp-chip" href="https://wa.me/919325293274" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>

        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)}>
        Menu
        </button>
      </div>
    </header>
  );
}

export default Navbar;
