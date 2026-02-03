import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">TaskFlow</h2>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/reduce">Counter</NavLink>
        <NavLink to="/form">Form</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;