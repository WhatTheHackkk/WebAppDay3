import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h1 className="nav-logo">
                <h3>HASH<span></span></h3>
            </h1>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/events">Events</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/register">Register</NavLink>
            </div>
        </nav>
    );
}
