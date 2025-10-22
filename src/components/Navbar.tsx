import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">BlogApp</h1>
      </div>

      <div className="navbar-right">
        <NavLink to="/posts" className="nav-btn home-btn">
          Trang chủ
        </NavLink>
        <NavLink to="/posts/new" className="nav-btn write-btn">
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
