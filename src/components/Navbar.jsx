import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo / Name */}
      <div className="logo">
        <h2>Khalid Hasan</h2>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/projects">Projects</Link>

        <Link to="/contact">Contact</Link>

      </div>

    </nav>
  );
}

export default Navbar;