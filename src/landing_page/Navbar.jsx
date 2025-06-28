import { useState } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light sticky-top border-bottom py-2 w-100 mx-0">
      <div className="container-fluid d-flex align-items-center justify-content-between">
      
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="media/images/logo.svg"
            alt="logo"
            style={{ width: "130px", height: "auto" }}
          />
        </Link>

        
        <button
          className="navbar-toggler"
          type="button"
          onClick={handleToggle}
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>&times;</span>
          ) : (
            <span className="navbar-toggler-icon"></span>
          )}
        </button>

       
        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-center">
            <li className="nav-item">
              <Link className="nav-link active" to="/signup" onClick={() => setMenuOpen(false)}>
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/products" onClick={() => setMenuOpen(false)}>
                Product
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/pricing" onClick={() => setMenuOpen(false)}>
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/support" onClick={() => setMenuOpen(false)}>
                Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
