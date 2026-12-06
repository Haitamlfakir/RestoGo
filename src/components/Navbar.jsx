import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className="navbar-brand"
        aria-label="RestoGo dashboard"
      >
        <svg
          className="navbar-brand-icon"
          viewBox="0 0 40 40"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M20 2.5a14.5 14.5 0 0 0-14.5 14.5c0 10.4 14.5 21 14.5 21s14.5-10.6 14.5-21A14.5 14.5 0 0 0 20 2.5Z"
            fill="currentColor"
          />
          <path
            d="M16 10v7m-3-7v4.5a3 3 0 0 0 6 0V10m-3 7v10m8-17v17m0-17c-2.2 2.4-3.2 5.1-3.2 8h3.2"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
        <span>
          Resto<span className="navbar-brand-accent">Go</span>
        </span>
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/dashboard" end>
          Dashboard
        </NavLink>
        <NavLink to="/menu" end>
          Menu
        </NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/tables" end>
          Tables
        </NavLink>
        <NavLink to="/orders" end>
          Orders
        </NavLink>
        <NavLink to="/kitchen">Kitchen</NavLink>
        <NavLink to="/report">Report</NavLink>
      </div>
    </nav>
  );
}
